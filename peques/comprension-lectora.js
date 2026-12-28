/* Comprensión lectora — Biblioteca de cuentos clásicos.
   Juego autocontenido: lee el cuento, oculta el texto y lanza 5 preguntas
   aleatorias de las 10 disponibles. Estrella dorada solo si acierta las 5. */
(function () {
  'use strict';

  var params = new URLSearchParams(location.search);
  var profileId = params.get('profile') || 'mireia';
  var STORE_PREFIX = 'mundoAprendizajeComprensionLecturaV1_';
  var STORE_KEY = STORE_PREFIX + profileId;
  var STAR_PATH = 'M12 2.2l2.94 5.96 6.58.96-4.76 4.64 1.12 6.55L12 17.21l-5.88 3.09 1.12-6.55-4.76-4.64 6.58-.96L12 2.2z';
  var LETTERS = ['A', 'B', 'C', 'D'];
  var SVG_NS = 'http://www.w3.org/2000/svg';

  function $(id) { return document.getElementById(id); }

  // Mismo sonido de victoria que el Penalti Matemático de CR7 (audios/victory.mp3, volumen 0.65).
  var victoryAudio = $('victoryAudio');
  if (victoryAudio) {
    victoryAudio.preload = 'auto';
    victoryAudio.volume = 0.65;
  }

  function playVictorySound() {
    if (!victoryAudio) return;
    try {
      victoryAudio.pause();
      victoryAudio.currentTime = 0;
      victoryAudio.muted = false;
      victoryAudio.volume = 0.65;
      var attempt = victoryAudio.play();
      if (attempt && typeof attempt.catch === 'function') attempt.catch(function () {});
    } catch (e) {}
  }

  function stopVictorySound() {
    if (!victoryAudio) return;
    try {
      victoryAudio.pause();
      victoryAudio.currentTime = 0;
    } catch (e) {}
  }

  var data = window.COMPRENSION_LECTORA;
  var stories = data && Array.isArray(data.stories) ? data.stories : [];
  var bySlug = {};
  stories.forEach(function (story) { bySlug[story.slug] = story; });

  var stars = loadStars();
  var currentStory = null;
  var quizQuestions = [];
  var quizAnswers = [];
  var quizIndex = 0;

  function clampCount(value) {
    var n = Math.floor(Number(value) || 0);
    if (n < 0) return 0;
    if (n > 9) return 9;
    return n;
  }

  function loadStars() {
    var result = {};
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === 'object') {
        stories.forEach(function (story) {
          var n = clampCount(parsed[story.slug]);
          if (n > 0) result[story.slug] = n;
        });
      }
    } catch (e) { /* almacenamiento bloqueado o dañado */ }
    return result;
  }

  function saveStars() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(stars)); } catch (e) { /* sin persistencia */ }
  }

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function starSvg() {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('class', 'star-shape');
    path.setAttribute('d', STAR_PATH);
    svg.appendChild(path);
    return svg;
  }

  function paintStar(el, count) {
    el.replaceChildren();
    el.classList.toggle('earned', count > 0);
    el.appendChild(starSvg());
    if (count >= 2) {
      var num = document.createElement('span');
      num.className = 'star-num';
      num.textContent = String(Math.min(9, count));
      el.appendChild(num);
    }
  }

  function starText(count) {
    if (!count) return 'Sin estrella';
    if (count === 1) return 'Estrella dorada';
    return 'Estrella dorada ×' + count;
  }

  function starAria(count) {
    if (!count) return 'Sin estrella';
    if (count === 1) return 'Estrella dorada conseguida';
    return 'Estrella dorada conseguida ' + count + ' veces';
  }

  function paintInlineStar(badgeEl, textEl, count) {
    paintStar(badgeEl, count);
    textEl.textContent = starText(count);
  }

  function coverPath(story) {
    return 'imagenes/comprension-lectora/' + story.cover;
  }

  function showScreen(id) {
    ['libraryScreen', 'readScreen', 'quizScreen', 'resultScreen'].forEach(function (screenId) {
      var node = $(screenId);
      if (node) node.hidden = screenId !== id;
    });
    window.scrollTo(0, 0);
  }

  function focusEl(el) {
    if (el && typeof el.focus === 'function') {
      try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    }
  }

  function addProgress() {
    try {
      if (!window.MiProgreso) return;
      var progress = window.MiProgreso.load(profileId);
      progress.rounds = (Number(progress.rounds) || 0) + 1;
      var gameKey = 'biblioteca_comprension-lectora';
      progress.byGame[gameKey] = (Number(progress.byGame[gameKey]) || 0) + 1;
      var area = window.MiProgreso.area(progress, 'biblioteca');
      area.gold += 1;
      window.MiProgreso.persist(profileId, progress);
    } catch (e) { /* el juego sigue aunque falle el marcador global */ }
  }

  function buildGrid() {
    var grid = $('grid');
    if (!grid) return;
    grid.replaceChildren();
    if (!stories.length) {
      var msg = document.createElement('p');
      msg.className = 'empty-msg';
      msg.textContent = 'No se han podido cargar los cuentos. Recarga la página.';
      grid.appendChild(msg);
      return;
    }
    var frag = document.createDocumentFragment();
    stories.forEach(function (story) {
      var count = stars[story.slug] || 0;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'story-card';
      card.dataset.slug = story.slug;
      card.setAttribute('aria-label', story.title + '. ' + starAria(count));

      var cover = document.createElement('span');
      cover.className = 'story-cover';
      var img = document.createElement('img');
      img.src = coverPath(story);
      img.alt = '';
      img.width = 600;
      img.height = 400;
      img.loading = 'lazy';
      img.decoding = 'async';
      cover.appendChild(img);

      var badge = document.createElement('span');
      badge.className = 'star-badge';
      paintStar(badge, count);
      cover.appendChild(badge);

      var band = document.createElement('span');
      band.className = 'story-band';
      band.style.setProperty('--band', story.color || 'rgb(40, 165, 188)');
      band.textContent = story.title;

      card.appendChild(cover);
      card.appendChild(band);
      card.addEventListener('click', function () { openStory(story); });
      frag.appendChild(card);
    });
    grid.appendChild(frag);

    var won = stories.filter(function (story) { return (stars[story.slug] || 0) > 0; }).length;
    var counter = $('starCounter');
    counter.replaceChildren();
    var icon = document.createElement('span');
    icon.className = 'star-badge inline-star';
    paintStar(icon, 1);
    var label = document.createElement('span');
    label.textContent = won + ' de ' + stories.length + ' estrellas';
    counter.appendChild(icon);
    counter.appendChild(label);
    counter.setAttribute('aria-label', 'Estrellas doradas conseguidas: ' + won + ' de ' + stories.length);
  }

  function showLibrary() {
    stopVictorySound();
    currentStory = null;
    quizQuestions = [];
    quizAnswers = [];
    quizIndex = 0;
    var storyBox = $('storyText');
    if (storyBox) storyBox.replaceChildren();
    buildGrid();
    showScreen('libraryScreen');
    focusEl($('libTitle'));
  }

  function openStory(story) {
    if (!story) return;
    stopVictorySound();
    currentStory = story;
    var count = stars[story.slug] || 0;

    var cover = $('readCover');
    cover.src = coverPath(story);
    cover.alt = 'Portada de ' + story.title;
    $('readTitle').textContent = story.title;

    var box = $('storyText');
    box.replaceChildren();
    (story.paragraphs || []).forEach(function (text) {
      var p = document.createElement('p');
      p.textContent = text;
      box.appendChild(p);
    });

    paintInlineStar($('readStar'), $('readStarText'), count);
    showScreen('readScreen');
    focusEl($('readTitle'));
  }

  function prepareQuiz() {
    if (!currentStory) return;
    var pool = Array.isArray(currentStory.questions) ? currentStory.questions : [];
    quizQuestions = shuffle(pool).slice(0, 5).map(function (item) {
      var order = shuffle([0, 1, 2, 3]);
      return {
        text: item.q,
        options: order.map(function (optionIndex) {
          return { text: item.options[optionIndex], correct: optionIndex === item.answer };
        })
      };
    });
    quizAnswers = new Array(quizQuestions.length).fill(null);
    quizIndex = 0;
    $('quizTitle').textContent = currentStory.title;
    paintInlineStar($('quizStar'), $('quizStarText'), stars[currentStory.slug] || 0);
  }

  function startQuiz() {
    if (!currentStory) return;
    stopVictorySound();
    // El cuento desaparece del DOM para que no pueda consultarse durante el reto.
    $('storyText').replaceChildren();
    prepareQuiz();
    if (!quizQuestions.length) return;
    showScreen('quizScreen');
    renderQuestion();
  }

  function updateDots() {
    var dots = $('dots');
    dots.replaceChildren();
    quizQuestions.forEach(function (_, index) {
      var dot = document.createElement('span');
      dot.className = 'dot';
      if (index < quizIndex || quizAnswers[index] != null) dot.classList.add('done');
      if (index === quizIndex) dot.classList.add('current');
      dots.appendChild(dot);
    });
  }

  function renderQuestion() {
    var item = quizQuestions[quizIndex];
    if (!item) return;
    var total = quizQuestions.length;
    $('quizProgress').textContent = 'Pregunta ' + (quizIndex + 1) + ' de ' + total;
    updateDots();

    var questionEl = $('questionText');
    questionEl.textContent = item.text;

    var optionsEl = $('options');
    optionsEl.replaceChildren();
    item.options.forEach(function (option, index) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option';
      btn.dataset.index = String(index);
      var selected = quizAnswers[quizIndex] === index;
      if (selected) btn.classList.add('selected');
      btn.setAttribute('aria-pressed', selected ? 'true' : 'false');

      var letter = document.createElement('span');
      letter.className = 'letter';
      letter.setAttribute('aria-hidden', 'true');
      letter.textContent = LETTERS[index] || String(index + 1);
      var label = document.createElement('span');
      label.className = 'option-text';
      label.textContent = option.text;

      btn.appendChild(letter);
      btn.appendChild(label);
      btn.addEventListener('click', function () { selectOption(index); });
      optionsEl.appendChild(btn);
    });

    var next = $('nextQuestion');
    next.disabled = quizAnswers[quizIndex] == null;
    next.textContent = quizIndex === total - 1 ? 'Ver resultado →' : 'Siguiente →';

    focusEl(questionEl);
  }

  function selectOption(index) {
    quizAnswers[quizIndex] = index;
    var buttons = $('options').querySelectorAll('.option');
    buttons.forEach(function (btn) {
      var isSelected = Number(btn.dataset.index) === index;
      btn.classList.toggle('selected', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });
    $('nextQuestion').disabled = false;
    updateDots();
  }

  function goNext() {
    if (quizAnswers[quizIndex] == null) return;
    if (quizIndex < quizQuestions.length - 1) {
      quizIndex += 1;
      renderQuestion();
    } else {
      finishQuiz();
    }
  }

  function paintBigStar(earned, count) {
    var box = $('bigStar');
    box.replaceChildren();
    box.classList.remove('earned');
    if (earned) {
      void box.offsetWidth; // reinicia la animación de la estrella en cada victoria
      box.classList.add('earned');
    }
    box.appendChild(starSvg());
    if (earned && count >= 2) {
      var num = document.createElement('span');
      num.className = 'star-num';
      num.textContent = String(Math.min(9, count));
      box.appendChild(num);
    }
  }

  function finishQuiz() {
    if (!currentStory) return;
    var correct = 0;
    quizQuestions.forEach(function (item, index) {
      var answer = quizAnswers[index];
      if (answer != null && item.options[answer] && item.options[answer].correct) correct += 1;
    });
    var total = quizQuestions.length;
    var allCorrect = total > 0 && correct === total;
    var slug = currentStory.slug;
    var previous = stars[slug] || 0;

    if (allCorrect && previous < 9) {
      stars[slug] = previous + 1;
      saveStars();
      addProgress();
    }
    var count = stars[slug] || 0;

    paintInlineStar($('resultStar'), $('resultStarText'), count);
    paintBigStar(allCorrect, count);

    if (allCorrect) {
      playVictorySound();
      $('resultTitle').textContent = '¡Estrella dorada conseguida!';
      $('resultScore').textContent = 'Aciertos: ' + correct + ' de ' + total;
      if (count <= 1) {
        $('resultMsg').textContent = '¡Has acertado las 5 preguntas! Has ganado la estrella dorada de este cuento.';
      } else if (count >= 9) {
        $('resultMsg').textContent = '¡Has acertado las 5 preguntas otra vez! Tu estrella ya luce un 9.';
      } else {
        $('resultMsg').textContent = '¡Has acertado las 5 preguntas otra vez! Tu estrella ya tiene un ' + count + '.';
      }
    } else {
      stopVictorySound();
      $('resultTitle').textContent = 'Esta vez no has conseguido la estrella';
      $('resultScore').textContent = 'Aciertos: ' + correct + ' de ' + total;
      $('resultMsg').textContent = 'Vuelve a leer el cuento con calma y fíjate bien en los detalles. Puedes intentarlo otra vez cuando quieras.';
    }

    showScreen('resultScreen');
    focusEl($('resultTitle'));
  }

  function exitQuiz() {
    var started = quizAnswers.some(function (answer) { return answer != null; });
    if (!started || typeof window.confirmarSalida !== 'function') {
      showLibrary();
      return;
    }
    window.confirmarSalida({
      title: '¿Quieres salir del reto?',
      text: 'Se perderán las respuestas de este intento.',
      yes: 'Sí, salir',
      no: 'No, seguir'
    }).then(function (ok) { if (ok) showLibrary(); });
  }

  function init() {
    $('backToLibrary').href = 'areas-test.html?area=biblioteca&profile=' + encodeURIComponent(profileId);
    $('readBack').addEventListener('click', showLibrary);
    $('resultBack').addEventListener('click', showLibrary);
    $('resultLibrary').addEventListener('click', showLibrary);
    $('quizExit').addEventListener('click', exitQuiz);
    $('startQuiz').addEventListener('click', startQuiz);
    $('nextQuestion').addEventListener('click', goNext);
    $('retryStory').addEventListener('click', function () { openStory(currentStory); });

    if (!stories.length) {
      $('grid').appendChild((function () {
        var p = document.createElement('p');
        p.className = 'empty-msg';
        p.textContent = 'No se han podido cargar los cuentos. Recarga la página.';
        return p;
      })());
      var counter = $('starCounter');
      counter.textContent = '0 de 0 estrellas';
      return;
    }
    buildGrid();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
