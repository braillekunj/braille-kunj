/* Braille Kunj: views, language, lessons, translator. */
(function (global) {
  var BK = global.BK || { name: { en: 'Braille Kunj', hi: 'ब्रैल कुंज' } };

  var S = {
    en: {
      tagline: 'Learn braille from the first dot',
      lede: 'Braille from the first dot, in Hindi and English, out loud and on the screen.',
      heroSub: 'For adults starting late, and for the teachers who teach them.',
      stripLessons: 'lessons, from the first dot to Grade 2',
      stripGames: 'games that drill what you learned',
      stripBrf: 'text to braille, ready for the embosser',
      goLearn: 'Start with lesson 1', goGames: 'Go to the game room', goTranslate: 'Open the translator', goAbout: 'Read about it',
      doneTitle: 'Lesson done.', doneText: 'You can write every cell in this lesson now.', nextLesson: 'Next lesson', allLessons: 'All lessons',
      start: 'Start learning', heroTranslate: 'Translate text',
      learn: 'Learn', learnSub: 'Lessons from zero',
      translate: 'Translate', translateSub: 'Text to braille, and a .brf file',
      games: 'Games', gamesSub: 'Practice what you learned',
      about: 'About', aboutSub: 'How to use it, and what it does not do',
      instrKicker: 'What to do now', speak: 'Speak', readCell: 'Read cell',
      touchNote: 'Screen reader off: hold the keys together, and the letter is spoken as you lift your fingers.',
      touchNote2: 'Screen reader on: tap the dots one at a time; the cell enters itself after a moment.',
      voiceOn: 'App voice on', voiceOff: 'App voice off', voiceShort: 'Voice', moreOptions: 'More options',
      voiceOnAria: 'App voice is on. Press to turn the app voice off.', voiceOffAria: 'App voice is off. Press to turn the app voice on.', sayAgain: 'Say it again', showAnswer: 'Show the answer',
      startHere: 'Start here', pathHint: 'Work down the list. Each lesson only uses the cells from the ones above it.',
      readPage: 'Read this page aloud', readPageText: 'Braille Kunj. Braille from the first dot, in Hindi and English, out loud and on the screen. To begin, choose I listen or I can see the screen, then press Start learning. Lesson one starts at the very beginning: what a braille cell is, and where the six dots are.',
      learnTitle: 'Learn braille', learnHint: 'Hindi braille first, then English. Start at lesson 1 of either. A lesson waits until you have the cells.',
      groupHi: 'Hindi braille (Bharati Braille 2.1)', groupEn: 'English braille (UEB, Grade 1 and Grade 2)',
      backHome: 'Back to home', backLessons: 'Back to lessons',
      repeat: 'Repeat', clear: 'Clear', enter: 'Enter cell', showCell: 'Show cell',
      cellLabel: 'Your cell', theCell: 'The cell',
      keyHint: 'On a computer press S D F J K L for dots 1 to 6, then Enter. Alt+R says the instruction again. On a phone tap the dots, then Enter.',
      modeTitle: 'How will you use this?',
      modeHint: 'Choose once. You can change it at any time, and the app voice switch is always in the top bar.',
      modeAudio: 'I use a screen reader', modeAudioSub: 'VoiceOver or TalkBack reads the instructions. The app stays quiet so it does not talk over them.',
      modeVisual: 'Read it to me', modeVisualSub: 'The app speaks each instruction aloud, and the cell is always drawn.',
      trTitle: 'Translate', trLabel: 'Text to translate', trGo: 'Translate', trBrf: 'Download .brf',
      trSize: 'Page size for .brf',
      trNote: 'Rupee amounts are written as "Rs." because no braille sign is standard for the rupee.',
      gamesTitle: 'Game room', gamesHint: 'Practice what you have learned. Every game works with the keyboard and with the phone.',
      aboutTitle: 'About',
      foot: 'Hindi in Bharati Braille 2.1, English in UEB Grade 1 and the Grade 2 contractions. Translation is Grade 1. A practice tool, not a recognised qualification.',
      done: 'done', cells: 'cells', nothing: 'Nothing to translate yet.',
      voiceWarn: 'This device has no Hindi voice, so the Hindi lessons will not be read aloud until a Hindi voice is installed in the system speech settings.',
      gamesNone: 'The game room is being finished. The lessons are complete and ready to use.',
      play: 'Play',
      backGames: 'Back to the game room',
      sizeA: '40 by 25 (default)', sizeB: '34 by 28 (Index Basic-D, common in India)', sizeC: '39 by 25', sizeD: '36 by 28',
      cellsOut: 'cells', tooLong: 'That is a long text, so it is shown as braille characters. Use the .brf download for the full file.',
      gameTitle: 'Game room', checkTitle: 'Check what you know', recordTitle: 'Practice record', recordName: 'Your name, for the record', print: 'Print this record', checkHint: 'Twenty cells, scored, with a practice record at the end.'
    },
    hi: {
      tagline: 'पहले बिंदु से ब्रैल सीखें',
      lede: 'पहले बिंदु से ब्रैल, हिंदी और अंग्रेज़ी में, आवाज़ के साथ और सेल सामने देखकर।',
      heroSub: 'देर से शुरू करने वाले बड़ों के लिए, और उन्हें पढ़ाने वाले शिक्षकों के लिए।',
      stripLessons: 'पाठ, पहले बिंदु से ग्रेड 2 तक',
      stripGames: 'खेल, जो सीखा है उसका अभ्यास',
      stripBrf: 'टेक्स्ट से ब्रैल, एम्बॉसर के लिए तैयार',
      goLearn: 'पाठ 1 से शुरू करें', goGames: 'खेल कक्ष में जाएँ', goTranslate: 'अनुवाद खोलें', goAbout: 'परिचय पढ़ें',
      doneTitle: 'पाठ पूरा हुआ।', doneText: 'अब आप इस पाठ की हर सेल लिख सकते हैं।', nextLesson: 'अगला पाठ', allLessons: 'सारे पाठ',
      start: 'सीखना शुरू करें', heroTranslate: 'टेक्स्ट का अनुवाद',
      learn: 'सीखें', learnSub: 'शुरू से पाठ',
      translate: 'अनुवाद', translateSub: 'टेक्स्ट से ब्रैल, और .brf फ़ाइल',
      games: 'खेल', gamesSub: 'जो सीखा है उसका अभ्यास',
      about: 'परिचय', aboutSub: 'कैसे इस्तेमाल करें, और यह क्या नहीं करता',
      instrKicker: 'अब क्या करना है', speak: 'सुनाओ', readCell: 'सेल पढ़ो',
      touchNote: 'स्क्रीन रीडर बंद: कुंजियाँ एक साथ दबाओ, उंगलियाँ उठाते ही अक्षर बोला जाता है।',
      touchNote2: 'स्क्रीन रीडर चालू: बिंदु एक-एक करके दबाओ, थोड़ी देर में सेल स्वयं दर्ज हो जाती है।',
      voiceOn: 'आवाज़ चालू', voiceOff: 'आवाज़ बंد', voiceShort: 'आवाज़', moreOptions: 'और विकल्प',
      voiceOnAria: 'आवाज़ चालू है। बंद करने के लिए दबाएँ।', voiceOffAria: 'आवाज़ बंद है। चालू करने के लिए दबाएँ।', sayAgain: 'फिर से सुनें', showAnswer: 'जवाब दिखाएँ',
      startHere: 'यहीं से शुरू', pathHint: 'सूची में ऊपर से नीचे चलें। हर पाठ में सिर्फ़़ वही सेल आती हैं जो ऊपर के पाठों में आई हैं।',
      readPage: 'यह पृष्ठ सुनें', readPageText: 'ब्रैल कुंज। पहले बिंदु से ब्रैल, हिंदी और अंग्रेज़ी में। शुरू करने के लिए पहले चुनें कि आप सुनते हैं या स्क्रीन देख सकते हैं, फिर सीखना शुरू करें दबाएँ। पाठ एक बिलकुल शुरू से है: ब्रैल सेल क्या है, और छह बिंदु कहाँ होते हैं।',
      learnTitle: 'ब्रैल सीखें', learnHint: 'पहले हिंदी ब्रैल, फिर अंग्रेज़ी। किसी भी हिस्से का पाठ 1 से शुरू करें। पाठ तब तक आगे नहीं बढ़ता जब तक बिंदु न आ जाएँ।',
      groupHi: 'हिंदी ब्रैल (भारती ब्रैल 2.1)', groupEn: 'अंग्रेज़ी ब्रैल (UEB, ग्रेड 1 और ग्रेड 2)',
      backHome: 'होम पर वापस', backLessons: 'पाठों पर वापस',
      repeat: 'दोहराएँ', clear: 'मिटाएँ', enter: 'सेल दर्ज करें', showCell: 'सेल दिखाएँ',
      cellLabel: 'आपकी सेल', theCell: 'सेल',
      keyHint: 'कंप्यूटर पर बिंदु 1 से 6 के लिए S D F J K L दबाएँ, फिर Enter। Alt+R से निर्देश फिर से सुनाई देगा। फ़ोन पर बिंदुओं को छुएँ, फिर Enter।',
      modeTitle: 'आप इसका इस्तेमाल कैसे करेंगे?',
      modeHint: 'एक बार चुनें। बाद में कभी भी बदल सकते हैं, और आवाज़ का बटन हमेशा ऊपर रहता है।',
      modeAudio: 'मैं स्क्रीन रीडर से पढ़ता हूँ', modeAudioSub: 'VoiceOver या TalkBack निर्देश पढ़ेगा। ऐप चुप रहेगा ताकि वह बीच में न बोले।',
      modeVisual: 'मुझे सुनाकर समझायें', modeVisualSub: 'ऐप हर निर्देश बोलकर बताएगा, और सेल हमेशा दिखेगी।',
      trTitle: 'अनुवाद', trLabel: 'जो टेक्स्ट अनुवाद करना है', trGo: 'अनुवाद करें', trBrf: '.brf डाउनलोड करें',
      trSize: '.brf के लिए पेज साइज़',
      trNote: 'रुपये का कोई मानक ब्रैल चिह्न नहीं है, इसलिए रुपया "Rs." लिखा जाता है।',
      gamesTitle: 'खेल कक्ष', gamesHint: 'जो सीखा है उसका अभ्यास करें। हर खेल कीबोर्ड और फ़ोन दोनों पर चलता है।',
      aboutTitle: 'परिचय',
      foot: 'हिंदी भारती ब्रैल 2.1 में, अंग्रेज़ी UEB ग्रेड 1 और ग्रेड 2 के संक्षिप्त चिह्नों में। अनुवाद ग्रेड 1 का। अभ्यास का साधन, मान्यता प्राप्त योग्यता नहीं।',
      done: 'पूरा', cells: 'सेल', nothing: 'अभी अनुवाद के लिए कुछ नहीं है।',
      voiceWarn: 'इस डिवाइस में हिंदी आवाज़ नहीं है, इसलिए हिंदी पाठ तब तक नहीं पढ़े जाएँगे जब तक सिस्टम की स्पीच सेटिंग में हिंदी आवाज़ न जोड़ी जाए।',
      gamesNone: 'खेल कक्ष बन रहा है। पाठ पूरे हैं और इस्तेमाल के लिए तैयार हैं।',
      play: 'खेलें',
      backGames: 'खेल कक्ष पर वापस',
      sizeA: '40 × 25 (डिफ़ॉल्ट)', sizeB: '34 × 28 (इंडेक्स बेसिक-डी, भारत में आम)', sizeC: '39 × 25', sizeD: '36 × 28',
      cellsOut: 'सेल', tooLong: 'टेक्स्ट लंबा है, इसलिए ब्रैल अक्षरों में दिखाया गया है। पूरी फ़ाइल के लिए .brf डाउनलोड करें।',
      gameTitle: 'खेल कक्ष', checkTitle: 'जाँचें कि क्या आता है', recordTitle: 'अभ्यास रिकॉर्ड', recordName: 'रिकॉर्ड के लिए आपका नाम', print: 'यह रिकॉर्ड प्रिंट करें', checkHint: 'बीस सेल, अंकों के साथ, अंत में अभ्यास रिकॉर्ड।'
    }
  };

  var state = { lang: 'en', view: 'home', mode: null };
  var input, runner, cellView, currentLesson = null;
  var gameInput, gameCellView, gameHost = null, currentGame = null;

  function $(id) { return document.getElementById(id); }
  function t(k) { return (S[state.lang] || S.en)[k] || S.en[k] || ''; }
  function nm() { return (BK.name || {})[state.lang] || BK.name.en; }

  function store(key, val) {
    try {
      if (val === undefined) return JSON.parse(localStorage.getItem(key) || 'null');
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) { return null; }
  }
  function progress() { return store('bc.progress') || {}; }
  function markDone(id) { var p = progress(); p[id] = true; store('bc.progress', p); }

  function applyStrings() {
    document.documentElement.lang = state.lang;
    $('brand-name').textContent = nm();
    $('brand-tag').textContent = t('tagline');
    $('hero-title').textContent = nm();
    $('home-lede').textContent = t('lede');
    if ($('home-sub')) $('home-sub').textContent = t('heroSub');
    if ($('hero-eyebrow')) $('hero-eyebrow').textContent = (BK.maker || {})[state.lang] || 'Accessible Tantra';
    if ($('hero-cell-sub')) $('hero-cell-sub').textContent = state.lang === 'hi' ? 'बिंदु 1 और 3' : 'dots 1 and 3';
    if ($('strip-lessons')) $('strip-lessons').textContent = t('stripLessons');
    if ($('strip-games')) $('strip-games').textContent = t('stripGames');
    if ($('strip-brf')) $('strip-brf').textContent = t('stripBrf');
    if ($('home-learn-go')) $('home-learn-go').textContent = t('goLearn');
    if ($('home-games-go')) $('home-games-go').textContent = t('goGames');
    if ($('home-translate-go')) $('home-translate-go').textContent = t('goTranslate');
    if ($('home-about-go')) $('home-about-go').textContent = t('goAbout');
    if ($('lesson-done-title')) $('lesson-done-title').textContent = t('doneTitle');
    if ($('btn-next-lesson')) $('btn-next-lesson').textContent = t('nextLesson');
    $('hero-start').textContent = t('start');
    $('hero-translate').textContent = t('heroTranslate');
    $('mode-title').textContent = t('modeTitle');
    $('mode-hint').textContent = t('modeHint');
    $('mode-audio').textContent = t('modeAudio');
    $('mode-audio-sub').textContent = t('modeAudioSub');
    $('mode-visual').textContent = t('modeVisual');
    $('mode-visual-sub').textContent = t('modeVisualSub');
    $('home-learn').textContent = t('learn'); $('home-learn-sub').textContent = t('learnSub');
    $('home-translate').textContent = t('translate'); $('home-translate-sub').textContent = t('translateSub');
    $('home-games').textContent = t('games'); $('home-games-sub').textContent = t('gamesSub');
    $('home-about').textContent = t('about'); $('home-about-sub').textContent = t('aboutSub');
    $('learn-title').textContent = t('learnTitle');
    $('learn-hint').textContent = t('pathHint');
    if ($('btn-read-home')) $('btn-read-home').textContent = t('readPage');
    if ($('instr-kicker')) $('instr-kicker').textContent = t('instrKicker');
    if ($('instr-block')) $('instr-block').setAttribute('aria-label', t('instrKicker'));
    if ($('btn-instr-repeat')) $('btn-instr-repeat').textContent = t('speak');
    if ($('btn-read-cell')) $('btn-read-cell').textContent = t('readCell');
    if (input && input._paint) input._paint();
    setVoice(global.Speech ? global.Speech.enabled : true);

    if ($('options-summary')) $('options-summary').textContent = t('moreOptions');
    var nLessons = flatLessons().length, nGames = (global.GameRoom && global.GameRoom.list ? global.GameRoom.list.length : 0);
    if ($('strip-num-lessons')) $('strip-num-lessons').textContent = String(nLessons);
    if ($('strip-num-games')) $('strip-num-games').textContent = String(nGames);
    if ($('btn-clear')) {
      var coarse = !!(global.matchMedia && global.matchMedia('(pointer: coarse)').matches) || (global.navigator && global.navigator.maxTouchPoints > 0);
      $('btn-clear').innerHTML = t('clear') + (coarse ? '' : ' <kbd>Backspace</kbd>');
    }

    labelEnter(input ? input.value() : '');
    if ($('cell-label')) $('cell-label').textContent = t('cellLabel');
    if ($('game-cell-label')) $('game-cell-label').textContent = t('cellLabel');
    if (gameCellView) gameCellView.setCaption(t('theCell'));
    if (cellView) cellView.setCaption(t('theCell'));
    ['a', 'b', 'c', 'd'].forEach(function (k, i) {
      var o = $('tr-size-' + k);
      if (o) o.textContent = t('size' + 'ABCD'[i]);
    });
    if ($('btn-game-back')) $('btn-game-back').textContent = t('backGames');
    if ($('key-hint')) $('key-hint').textContent = t('keyHint');

    $('tr-title').textContent = t('trTitle'); $('tr-label').textContent = t('trLabel');
    $('tr-go').textContent = t('trGo'); $('tr-brf').textContent = t('trBrf');
    $('tr-brf-label').textContent = t('trSize'); $('tr-note').textContent = t('trNote');
    $('games-title').textContent = t('gamesTitle'); $('games-hint').textContent = t('gamesHint');
    if ($('btn-check')) $('btn-check').textContent = t('checkTitle');
    if ($('check-hint')) $('check-hint').textContent = t('checkHint');
    $('about-title').textContent = t('aboutTitle');
    $('foot-line').textContent = nm() + '. ' + t('foot');
    document.querySelectorAll('[data-go="home"]').forEach(function (b) { if (b.classList.contains('back')) b.textContent = t('backHome'); });
    document.querySelectorAll('[data-go="learn"]').forEach(function (b) { if (b.classList.contains('back')) b.textContent = t('backLessons'); });
    $('lang-hi').setAttribute('aria-pressed', state.lang === 'hi' ? 'true' : 'false');
    $('lang-en').setAttribute('aria-pressed', state.lang === 'en' ? 'true' : 'false');
    document.title = nm() + ' · ' + (state.lang === 'hi' ? 'ब्रैल कुंज' : 'Braille Kunj');
    if (global.Speech) global.Speech.setLang(state.lang === 'hi' ? 'hi-IN' : 'en-IN');
    document.querySelectorAll('.mode-opt').forEach(function (b) {
      b.setAttribute('aria-pressed', state.mode === b.getAttribute('data-mode') ? 'true' : 'false');
    });
    renderLessons();
    renderGames();
    renderAbout();
    if (lastRecord) renderRecord();
    voiceNote();
  }

  function show(view) {
    ['home', 'learn', 'lesson', 'translate', 'games', 'game', 'record', 'about'].forEach(function (v) {
      var el = $('view-' + v);
      if (el) el.hidden = (v !== view);
    });
    state.view = view;
    document.body.classList.toggle('in-lesson', view === 'lesson' || view === 'game');
    if (view === 'lesson' && $('instr-block')) { $('instr-block').focus(); return; }
    var h = $('view-' + view).querySelector('h1,h2');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
  }

  function lessonsFor(lang) { return (global.LESSONS && global.LESSONS[lang]) || []; }

  /* The buttons say in words what they will do, not only what they look like. */
  function labelEnter(dots) {
    var b = $('btn-enter');
    if (!b) return;
    var hi = state.lang === 'hi';
    var list = (dots || '').split('').join(' ');
    var one = (dots || '').length === 1;
    b.setAttribute('aria-label', dots
      ? (hi ? 'सेल दर्ज करें: अभी बिंदु ' + list + (one ? ' दबा है' : ' दबे हैं')
            : 'Enter cell: ' + (one ? 'dot ' : 'dots ') + list + (one ? ' is pressed now' : ' are pressed now'))
      : (hi ? 'सेल दर्ज करें: अभी कोई बिंदु नहीं दबा है' : 'Enter cell: no dots pressed yet'));
  }

  /* The app's own voice is an addition. A screen reader user turns it off here, once,
     and it stays off. Browsers cannot report a running screen reader, so this is the switch. */
  function setVoice(on) {
    if (global.Speech) global.Speech.setEnabled(on);
    store('bc.voice', !!on);
    var b = $('btn-voice');
    if (b) {
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('aria-label', on ? t('voiceOnAria') : t('voiceOffAria'));
    }
    var txt = $('btn-voice-text');
    if (txt) txt.textContent = t('voiceShort');
  }

  function setBar(pct) {
    var bar = $('lesson-bar');
    var wrap = $('lesson-bar-wrap');
    if (bar) bar.style.width = Math.max(0, Math.min(100, pct)) + '%';
    if (wrap) wrap.setAttribute('aria-valuenow', String(Math.round(pct)));
  }

  function flatLessons() {
    var out = [];
    lessonGroups().forEach(function (g) { out = out.concat(g.items); });
    return out;
  }

  function nextLesson(les) {
    var all = flatLessons();
    var i = all.indexOf(les);
    return (i >= 0 && i + 1 < all.length) ? all[i + 1] : null;
  }

  function showLessonDone(les) {
    var box = $('lesson-done');
    if (!box) return;
    var nx = nextLesson(les);
    $('lesson-done-text').textContent = t('doneText') + (nx ? '' : ' ' + t('allLessons') + '.');
    $('btn-next-lesson').hidden = !nx;
    $('btn-next-lesson').onclick = nx ? function () { startLesson(nx); } : null;
    box.hidden = false;
    if (global.Speech) global.Speech.say(t('doneTitle') + ' ' + t('doneText'));
  }

  /* Both scripts, always. A Hindi-medium learner still needs English braille, and a sighted
     trainee may want Hindi: the list shows both, in the language the learner is reading. */
  function lessonGroups() {
    return [
      { key: 'hi', head: t('groupHi'), items: lessonsFor('hi') },
      { key: 'en', head: t('groupEn'), items: lessonsFor('en') }
    ];
  }

  function renderLessons() {
    var list = $('lesson-list');
    if (!list) return;
    var done = progress();
    list.innerHTML = '';
    lessonGroups().forEach(function (group) {
      if (!group.items.length) return;
      var head = document.createElement('li');
      head.className = 'lesson-group';
      head.innerHTML = '<span>' + group.head + '</span>';
      list.appendChild(head);
      group.items.forEach(function (les, i) {
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      var count = 0;
      (les.steps || []).forEach(function (s) {
        if (s.type === 'learn') count++;
        if (s.items) count += s.items.length;
        if (s.cells) count += s.cells.length;
      });
      var about = les.about ? (les.about[state.lang] || les.about.en) : '';
      var start = (i === 0 && !done[les.id]) ? '<span class="lesson-start">' + t('startHere') + '</span>' : '';
      b.innerHTML = '<span class="lesson-row"><span class="lesson-title">' + (i + 1) + '. ' + (les.title[state.lang] || les.title.en) + '</span>' +
        '<span class="meta">' + start + count + ' ' + t('cells') + (done[les.id] ? ' · <span class="done">' + t('done') + '</span>' : '') + '</span></span>' +
        (about ? '<span class="lesson-about">' + about + '</span>' : '');
      b.addEventListener('click', function () { startLesson(les); });
      li.appendChild(b);
      list.appendChild(li);
      });
    });
  }

  function startLesson(les) {
    currentLesson = les;
    show('lesson');
    var done = $('lesson-done');
    if (done) done.hidden = true;
    setBar(0);
    if ($('lesson-name')) $('lesson-name').textContent = les.title[state.lang] || les.title.en;
    if (global.Speech) global.Speech.unlock();
    voiceNote(true);
    runner.start(les, state.lang, state.mode || 'voice');
  }

  /* Said once, on the home page, before any lesson starts: never inside a lesson,
     where the instruction has to be the first thing heard. */
  /* Every key press says which dot it was and whether it is now on or off. A changed
     accessible name is not announced by itself, so the polite live region says it. */
  var keyFlip = false;
  function announceKey(dot, on, viaTap) {
    var hi = state.lang === 'hi';
    var el = $('key-status');
    if (el) {
      var mirror = hi
        ? '\u092c\u093f\u0902\u0926\u0941 ' + dot + (on ? ' \u0926\u092c\u093e \u0939\u0941\u0906' : ' \u0928\u0939\u0940\u0902 \u0926\u092c\u093e')
        : 'Dot ' + dot + (on ? ', pressed' : ', not pressed');
      keyFlip = !keyFlip;
      el.textContent = mirror + (keyFlip ? '\u200b' : '');
    }
    /* a real tap is the one channel proven to work on the phone: speak in the same tick */
    if (!viaTap || !global.Speech || !global.Speech.sayUrgent) return;
    var dotLine = hi ? '\u092c\u093f\u0902\u0926\u0941 ' + dot + (on ? '' : ' \u092c\u0902\u0926')
                     : 'Dot ' + dot + (on ? '' : ' off');
    var pending = (runner && runner.takeUnheard) ? runner.takeUnheard() : '';
    global.Speech.sayUrgent(pending ? pending + ' ' + dotLine : dotLine);
  }

  function voiceNote(alsoSpeak) {
    var missing = state.lang === 'hi' && global.Speech && !global.Speech.hasLang('hi');
    var el = $('voice-note');
    if (el) {
      el.hidden = !missing;
      el.textContent = missing ? t('voiceWarn') : '';
    }
    if (missing && alsoSpeak && global.Speech) global.Speech.say(S.en.voiceWarn);
  }

  function renderGames() {
    var list = $('game-list');
    if (!list) return;
    list.innerHTML = '';
    var games = (global.GameRoom && global.GameRoom.list) || [];
    if (!games.length) {
      var p = document.createElement('p');
      p.className = 'hint';
      p.textContent = t('gamesNone');
      list.appendChild(p);
      return;
    }
    /* one dot more for each game: a quiet count, not decoration */
    var icons = [
      [1, 0, 0, 0, 0, 0], [1, 1, 0, 0, 0, 0], [1, 0, 1, 0, 1, 0], [1, 1, 1, 1, 0, 0], [1, 1, 1, 1, 1, 1]
    ];
    games.forEach(function (g, gi) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'game-card';
      var pat = icons[gi % icons.length];
      var icon = '<span class="card-icon" aria-hidden="true">' + pat.map(function (on) {
        return '<i class="' + (on ? '' : 'flat') + '"></i>';
      }).join('') + '</span>';
      b.innerHTML = icon +
                    '<span class="card-title">' + (g.title[state.lang] || g.title.en) + '</span>' +
                    '<span class="card-sub">' + (g.desc[state.lang] || g.desc.en) + '</span>' +
                    '<span class="game-play">' + t('play') + '</span>';
      b.addEventListener('click', function () { startGame(g); });
      list.appendChild(b);
    });
  }

  function startCheck() {
    if (gameHost) gameHost.stop();
    show('game');
    $('game-title').textContent = t('checkTitle');
    $('game-status').textContent = '';
    $('game-prompt').textContent = '';
    $('game-feedback').textContent = '';
    $('game-choices').innerHTML = '';
    $('game-choices').hidden = true;
    if (global.Speech) global.Speech.unlock();
    gameInput.enable(true);
    gameInput.clear();
    gameHost = new global.GameRoom.host({
      lang: state.lang, mode: state.mode || 'voice', say: function (txt, opts) { if (global.Speech) global.Speech.say(txt, opts); },
      input: gameInput, cellView: gameCellView,
      els: { prompt: $('game-prompt'), status: $('game-status'), feedback: $('game-feedback'), choices: $('game-choices'), inputWrap: $('game-cell'), enterBtn: $('btn-game-enter') },
      onEnd: function () { gameInput.enable(false); }
    });
    global.Exam.start({ host: gameHost, lang: state.lang, onFinish: showRecord });
  }

  var lastRecord = null;

  function showRecord(res) {
    lastRecord = res;
    gameInput.enable(false);
    show('record');
    renderRecord();
  }

  function renderRecord() {
    if (!lastRecord) return;
    var name = store('bc.name') || '';
    $('record-name').value = name;
    $('record-body').innerHTML = global.Exam.recordHTML(lastRecord, name, state.lang);
    $('record-title').textContent = t('recordTitle');
    $('record-name-label').textContent = t('recordName');
    $('btn-print').textContent = t('print');
  }

  function startGame(g) {
    currentGame = g;
    voiceNote();
    if (gameHost) gameHost.stop();
    show('game');
    $('game-title').textContent = g.title[state.lang] || g.title.en;
    $('game-status').textContent = '';
    $('game-prompt').textContent = '';
    $('game-feedback').textContent = '';
    $('game-feedback').className = 'feedback';
    $('game-choices').innerHTML = '';
    $('game-choices').hidden = true;
    if (global.Speech) global.Speech.unlock();
    gameInput.enable(true);
    gameInput.clear();
    gameHost = new global.GameRoom.host({
      lang: state.lang, mode: state.mode || 'voice', say: function (txt, opts) { if (global.Speech) global.Speech.say(txt, opts); },
      input: gameInput, cellView: gameCellView,
      els: { prompt: $('game-prompt'), status: $('game-status'), feedback: $('game-feedback'), choices: $('game-choices'), inputWrap: $('game-cell'), enterBtn: $('btn-game-enter') },
      onEnd: function () { gameInput.enable(false); }
    });
    g.run(gameHost);
  }

  function renderAbout() {
    var body = $('about-body');
    if (!body) return;
    var hi = state.lang === 'hi';
    var standards = (BK.standards || {})[state.lang] || '';
    var status = (BK.status || {})[state.lang] || '';
    var desc = (BK.description || {})[state.lang] || '';
    body.innerHTML = hi ? [
      '<p>' + desc + '</p>',
      '<p>फ़ोन पर जो कुंजियाँ चाहिए वे दबाकर उंगलियाँ उठाएँ: दो या ज़्यादा बिंदु साथ दबे हों तो उंगली उठते ही अक्षर पढ़ा जाता है। एक अकेला बिंदु थोड़ा रुककर स्वयं पढ़ा जाता है, ताकि स्क्रीन रीडर से एक-एक बिंदु बनाया जा सके। कंप्यूटर पर 1 से 6 अंक दबाकर आखिरी छोड़ें। स्क्रीन रीडर के साथ S D F J K L भी वही करते हैं।</p>',
      '<p>पाठ तब तक आगे नहीं बढ़ता जब तक आपको बिंदु न आ जाएँ। हर सेल दो बार लगातार सही लिखना पड़ता है।</p>',
      '<p>' + standards + '</p>',
      '<p>' + status + '</p>',
      '<p>आवाज़ आपके ब्राउज़र और सिस्टम से आती है, इसलिए हिंदी आवाज़ सिस्टम में जोड़नी पड़ सकती है।</p>'
    ].join('') : [
      '<p>' + desc + '</p>',
      '<p>On a phone, hold the keys you want and lift your fingers: a chord of two or more dots is read as soon as you let go. A single dot waits a moment, then reads itself, so a screen reader user can build a cell one dot at a time. On a computer, hold the number keys 1 to 6 and release the last one. On a computer with a screen reader, S D F J K L do the same thing.</p>',
      '<p>A lesson does not move on until you have the cells. Each cell has to be written correctly twice in a row.</p>',
      '<p>' + standards + '</p>',
      '<p>' + status + '</p>',
      '<p>The voice comes from your browser and system, so a Hindi voice may need to be installed in your system speech settings.</p>'
    ].join('');
  }

  function translateNow() {
    var txt = $('tr-input').value || '';
    var out = $('tr-out');
    if (!txt.trim()) { out.textContent = t('nothing'); out.dataset.cells = ''; return; }
    txt = txt.replace(/₹/g, 'Rs. ');
    var isHi = /[\u0900-\u097F]/.test(txt);
    var res = isHi ? global.HindiBraille.translate(txt) : global.EnglishBraille.translate(txt);
    var uni = isHi ? global.HindiBraille.toUnicode(res.cells) : global.EnglishBraille.toUnicode(res.cells);
    var drawn = global.CellRender ? global.CellRender.html(res.cells, t('cellsOut')) : null;
    if (drawn) { out.innerHTML = drawn.html; }
    else { out.textContent = uni + '\n\n' + t('tooLong'); }
    out.dataset.cells = JSON.stringify(res.cells);
    out.dataset.script = isHi ? 'hi' : 'en';
    if (res.warnings && res.warnings.length) {
      out.textContent += '\n\n(' + (state.lang === 'hi' ? 'ये अक्षर नहीं बदले: ' : 'not translated: ') + res.warnings.join(' ') + ')';
    }
  }

  function downloadBrf() {
    var out = $('tr-out');
    if (!out.dataset.cells) translateNow();
    if (!out.dataset.cells) return;
    var cells = JSON.parse(out.dataset.cells);
    var size = ($('tr-size').value || '40x25').split('x');
    var text = global.BRF.build(cells, { cols: parseInt(size[0], 10), rows: parseInt(size[1], 10) });
    var blob = new Blob([text], { type: 'application/octet-stream' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = (out.dataset.script === 'hi' ? 'braille-hindi' : 'braille-english') + '-' + size[0] + 'x' + size[1] + '.brf';
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  /* One place for a language change, so nothing is left in the old language. */
  function switchLang(lang) {
    if (state.lang === lang) return;
    state.lang = lang;
    if (gameHost) gameHost.stop();
    applyStrings();
    if (state.view === 'lesson' && runner && currentLesson) {
      runner.relang(lang);
      labelEnter(input ? input.value() : '');
    }
  }

  function setMode(mode) {
    if (mode === 'audio') mode = 'screenreader';
    if (mode === 'visual') mode = 'voice';
    state.mode = mode;
    store('bc.mode', mode);
    setVoice(mode !== 'screenreader');
    $('mode-card').hidden = true;
    document.querySelectorAll('.mode-opt').forEach(function (b) {
      b.setAttribute('aria-pressed', state.mode === b.getAttribute('data-mode') ? 'true' : 'false');
    });
    if (global.Speech) global.Speech.unlock();
  }

  function boot() {
    global.LESSONS = { en: (global.LESSONS_EN || []).concat(global.LESSONS_EN_G2 || []), hi: global.LESSONS_HI || [] };
    state.mode = store('bc.mode');
    if (state.mode === 'audio') state.mode = 'screenreader';
    if (state.mode === 'visual') state.mode = 'voice';
    if (state.mode) $('mode-card').hidden = true;
    var savedVoice = store('bc.voice');
    if (savedVoice === false || state.mode === 'screenreader') setVoice(false);

    input = new global.ChordInput($('cell'), {
      onCommit: function (dots, meta) { if (runner) runner.submitChord(dots, meta); },
      dotLabel: function (d, on) {
        return state.lang === 'hi'
          ? 'बिंदु ' + d + (on ? ', दबा हुआ' : ', नहीं दबा')
          : 'Dot ' + d + (on ? ', pressed' : ', not pressed');
      },
      onAnnounce: function (d, on, viaTap) { announceKey(d, on, viaTap); },
      onChange: function (dots) { labelEnter(dots); }
    });
    cellView = $('cellview') ? new global.CellView($('cellview'), { caption: t('theCell') }) : null;
    gameInput = new global.BrailleInput($('game-cell'), {
      onSubmit: function (v) { if (gameHost) gameHost.onCell ? gameHost.onCell(v) : null; },
      onRepeat: function () {},
      onClear: function () {},
      onEscape: function () { show('games'); gameInput.enable(false); }
    });
    gameCellView = new global.CellView($('game-cellview'), { caption: t('theCell') });
    runner = new global.LessonRunner({
      promptEl: $('prompt'), feedbackEl: $('feedback'), cellStatusEl: $('cell-status'), typedEl: $('typed'), progressEl: $('lesson-progress'),
      input: input, cellView: cellView, instrEl: $('prompt'), moreEl: $('instr-more'), nextEl: $('next-preview'),
      onStep: function (i, n) { setBar(n ? (i / n) * 100 : 0); },
      onFinish: function (les) { markDone(les.id); renderLessons(); setBar(100); showLessonDone(les); }
    });
    input.onEscape = function () { show('learn'); input.enable(false); };

    document.querySelectorAll('[data-go]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (global.Speech) global.Speech.unlock();
        var to = b.getAttribute('data-go');
        if (to !== 'lesson') { input.enable(false); }
        if (to !== 'game' && gameInput) { gameInput.enable(false); if (gameHost) gameHost.stop(); }
        show(to);
      });
    });
    document.querySelectorAll('.mode-opt').forEach(function (b) {
      b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); });
    });

    $('lang-hi').addEventListener('click', function () { switchLang('hi'); });
    $('lang-en').addEventListener('click', function () { switchLang('en'); });
    if ($('btn-repeat')) $('btn-repeat').addEventListener('click', function () { runner.sayInstruction(); });
    if ($('btn-instr-repeat')) $('btn-instr-repeat').addEventListener('click', function () { runner.sayInstruction(); });

    if ($('btn-read-cell')) $('btn-read-cell').addEventListener('click', function () {
      if (runner && runner.readCell) runner.readCell();
    });

    if ($('btn-clear')) $('btn-clear').addEventListener('click', function () {
      var had = input && input.value ? input.value() : '';
      input.clear();
      if (!had && state.view === 'lesson' && runner && runner.clearNote) runner.clearNote();
    });

    $('btn-game-enter').addEventListener('click', function () { if (gameInput) gameInput.submit(); });
    $('btn-game-clear').addEventListener('click', function () { if (gameInput) gameInput.clear(true); });
    $('btn-game-repeat').addEventListener('click', function () { if (gameHost && gameHost.repeat) gameHost.repeat(); });
    $('btn-check').addEventListener('click', startCheck);
    $('record-name').addEventListener('input', function () { store('bc.name', this.value); if (lastRecord) $('record-body').innerHTML = global.Exam.recordHTML(lastRecord, this.value, state.lang); });
    $('btn-print').addEventListener('click', function () { window.print(); });
    $('tr-go').addEventListener('click', translateNow);
    $('tr-brf').addEventListener('click', downloadBrf);
    $('brand-home').addEventListener('click', function (e) { e.preventDefault(); show('home'); });
    if ($('btn-voice')) {
      $('btn-voice').addEventListener('click', function () {
        var on = !(global.Speech && global.Speech.enabled);
        setVoice(on);
        if (on && state.view === 'lesson' && runner && runner.sayInstruction) runner.sayInstruction();
      });
    }
    if ($('btn-read-home')) {
      $('btn-read-home').addEventListener('click', function () {
        if (global.Speech) { global.Speech.unlock(); global.Speech.say(t('readPageText')); }
      });
    }
    /* iOS only lets speech start inside a gesture: take the first one, whatever it is */
    (function () {
      var once = function () {
        if (global.Speech) global.Speech.unlock();
        document.removeEventListener('pointerdown', once, true);
        document.removeEventListener('touchstart', once, true);
        document.removeEventListener('keydown', once, true);
      };
      document.addEventListener('pointerdown', once, true);
      document.addEventListener('touchstart', once, true);
      document.addEventListener('keydown', once, true);
    })();

    applyStrings();
    show('home');
  }

  document.addEventListener('DOMContentLoaded', boot);
  global.BC = { state: state, show: show, translateNow: translateNow, setMode: setMode };
})(window);
