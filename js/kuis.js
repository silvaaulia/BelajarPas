(function () {
  'use strict';
  var QUESTIONS = [
    {
      question: 'Ketika mempelajari materi baru, kamu lebih mudah memahami jika...',
      options: [
        { key: 'A', type: 'V', text: 'Melihat gambar, diagram, atau ilustrasi.' },
        { key: 'B', type: 'A', text: 'Mendengarkan penjelasan dari orang lain.' },
        { key: 'C', type: 'K', text: 'Langsung mencoba atau mempraktikkannya.' }
      ]
    },
    {
      question: 'Ketika mengingat informasi, kamu biasanya...',
      options: [
        { key: 'A', type: 'V', text: 'Mengingat bentuk tulisan, warna, atau gambar.' },
        { key: 'B', type: 'A', text: 'Mengingat suara atau penjelasan yang pernah didengar.' },
        { key: 'C', type: 'K', text: 'Mengingat pengalaman saat melakukan sesuatu.' }
      ]
    },
    {
      question: 'Metode belajar yang paling kamu sukai adalah...',
      options: [
        { key: 'A', type: 'V', text: 'Membaca buku dengan catatan berwarna dan mind map.' },
        { key: 'B', type: 'A', text: 'Mendengarkan penjelasan atau berdiskusi.' },
        { key: 'C', type: 'K', text: 'Melakukan praktik atau simulasi langsung.' }
      ]
    },
    {
      question: 'Ketika mengikuti pembelajaran di kelas, kamu lebih tertarik pada...',
      options: [
        { key: 'A', type: 'V', text: 'Presentasi dengan gambar dan ilustrasi.' },
        { key: 'B', type: 'A', text: 'Penjelasan guru atau diskusi kelas.' },
        { key: 'C', type: 'K', text: 'Kegiatan praktik dan demonstrasi.' }
      ]
    },
    {
      question: 'Ketika menghadapi materi yang sulit, kamu akan...',
      options: [
        { key: 'A', type: 'V', text: 'Membuat rangkuman visual atau diagram.' },
        { key: 'B', type: 'A', text: 'Meminta seseorang menjelaskan materi tersebut.' },
        { key: 'C', type: 'K', text: 'Mencoba mengerjakan latihan atau praktik langsung.' }
      ]
    },
    {
      question: 'Ketika menghafal sesuatu, kamu lebih nyaman dengan...',
      options: [
        { key: 'A', type: 'V', text: 'Membaca dan melihat tulisan berulang kali.' },
        { key: 'B', type: 'A', text: 'Mengucapkan atau mendengarkan materi berulang kali.' },
        { key: 'C', type: 'K', text: 'Menulis ulang atau melakukan gerakan yang berkaitan dengan materi.' }
      ]
    },
    {
      question: 'Ketika belajar bersama teman, kamu lebih suka...',
      options: [
        { key: 'A', type: 'V', text: 'Membuat catatan atau rangkuman bersama.' },
        { key: 'B', type: 'A', text: 'Berdiskusi dan saling menjelaskan materi.' },
        { key: 'C', type: 'K', text: 'Mengerjakan proyek atau latihan bersama.' }
      ]
    },
    {
      question: 'Aktivitas yang paling membuatmu nyaman saat belajar adalah...',
      options: [
        { key: 'A', type: 'V', text: 'Melihat video pembelajaran, infografis, atau ilustrasi.' },
        { key: 'B', type: 'A', text: 'Mendengarkan podcast atau penjelasan materi.' },
        { key: 'C', type: 'K', text: 'Melakukan eksperimen, simulasi, atau praktik langsung.' }
      ]
    }
  ];

  var currentIndex = 0;
  var answers = new Array(QUESTIONS.length).fill(null);

  function renderQuestion() {
    var q = QUESTIONS[currentIndex];
    var selectedType = answers[currentIndex];
    var stepNumber = currentIndex + 1;

    document.getElementById('quiz-progress-label').textContent = 'Pertanyaan ' + stepNumber + ' dari ' + QUESTIONS.length;
    document.getElementById('quiz-step-badge').textContent = 'Pertanyaan ' + stepNumber;
    document.getElementById('quiz-progress-fill').style.width = ((stepNumber / QUESTIONS.length) * 100) + '%';
    document.getElementById('quiz-progress-bar-container').setAttribute('aria-valuenow', String(stepNumber));
    document.getElementById('quiz-question-text').textContent = q.question;
    document.getElementById('quiz-error-msg').hidden = true;

    var list = document.getElementById('quiz-options-list');
    list.innerHTML = '';

    q.options.forEach(function (opt) {
      var isSelected = selectedType === opt.type;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.setAttribute('role', 'radio');
      btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      btn.setAttribute('data-component-id', 'card-interactive-2');
      btn.setAttribute('data-component-type', 'card');
      btn.setAttribute('data-component-variant', 'interactive');
      btn.className = isSelected
        ? 'w-full text-left bg-accent-blue-soft border-2 border-light-primary rounded-xl p-4 transition-colors duration-state-change ease-state-change flex items-center gap-4 cursor-pointer'
        : 'w-full text-left bg-light-surface border border-light-outline-variant rounded-xl p-4 hover:border-light-primary hover:bg-accent-blue-soft/40 transition-colors duration-state-change ease-state-change flex items-center gap-4 cursor-pointer';

      var badge = document.createElement('span');
      badge.className = isSelected
        ? 'w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md flex items-center justify-center shrink-0'
        : 'w-8 h-8 rounded-full bg-light-surface-container text-light-primary font-mono text-mono-md flex items-center justify-center shrink-0';
      badge.textContent = opt.key;

      var text = document.createElement('span');
      text.className = 'font-body text-body-md text-light-on-surface flex-1';
      text.setAttribute('data-design-text-token', 'body-md');
      text.textContent = opt.text;

      btn.appendChild(badge);
      btn.appendChild(text);

   btn.addEventListener('click', function () {
  answers[currentIndex] = opt.type;

  // Perbarui tampilan pilihan tanpa membangun ulang seluruh pertanyaan
  Array.from(list.children).forEach(function (button) {
var isSelected = button === btn;
button.setAttribute('aria-checked', isSelected ? 'true' : 'false');

button.className = isSelected
  ? 'w-full text-left bg-accent-blue-soft border-2 border-light-primary rounded-xl p-4 transition-colors duration-state-change ease-state-change flex items-center gap-4 cursor-pointer'
  : 'w-full text-left bg-light-surface border border-light-outline-variant rounded-xl p-4 hover:border-light-primary hover:bg-accent-blue-soft/40 transition-colors duration-state-change ease-state-change flex items-center gap-4 cursor-pointer';

var badge = button.querySelector('span:first-child');

badge.className = isSelected
  ? 'w-8 h-8 rounded-full bg-light-primary text-light-on-primary font-mono text-mono-md flex items-center justify-center shrink-0'
  : 'w-8 h-8 rounded-full bg-light-surface-container text-light-primary font-mono text-mono-md flex items-center justify-center shrink-0';
  });
});

      list.appendChild(btn);
    });

    document.getElementById('btn-prev-question').disabled = currentIndex === 0;
    document.getElementById('btn-next-label').textContent = currentIndex === QUESTIONS.length - 1 ? 'Lanjut Isi Data' : 'Selanjutnya';
  }

  window.prevQuestion = function () {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  };

  function showStep(step) {
    var quizView = document.getElementById('view-quiz');
    var identityView = document.getElementById('view-identity');
    var sentView = document.getElementById('view-sent');
    var resultView = document.getElementById('view-result');
    quizView.hidden = step !== 'quiz';
    identityView.hidden = step !== 'identity';
    if (sentView) sentView.hidden = step !== 'sent';
    if (resultView) resultView.hidden = step !== 'result';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.showResultView = function () {
    showStep('result');
  };

  window.nextQuestion = function () {
    if (!answers[currentIndex]) {
      document.getElementById('quiz-error-msg').hidden = false;
      return;
    }
    if (currentIndex < QUESTIONS.length - 1) {
      currentIndex += 1;
      renderQuestion();
    } else {
      showStep('identity');
    }
  };

  window.backToQuiz = function () {
    showStep('quiz');
    renderQuestion();
  };

  window.retakeQuiz = function () {
    currentIndex = 0;
    answers = new Array(QUESTIONS.length).fill(null);
    var form = document.getElementById('identity-form');
    if (form) form.reset();
    clearFieldError('fullname');
    clearFieldError('email');
    showStep('quiz');
    renderQuestion();
  };

  window.clearFieldError = function (field) {
    var errorEl = document.getElementById('error-' + field);
    var inputEl = document.getElementById('input-' + field);
    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }
    if (inputEl) {
      inputEl.removeAttribute('aria-invalid');
      inputEl.classList.remove('border-light-error');
    }
  };

  function setFieldError(field, message) {
    var errorEl = document.getElementById('error-' + field);
    var inputEl = document.getElementById('input-' + field);
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.hidden = false;
    }
    if (inputEl) {
      inputEl.setAttribute('aria-invalid', 'true');
      inputEl.classList.add('border-light-error');
    }
  }

  var STYLE_INFO = {
    V: {
      name: 'Visual',
      icon: 'assets/images/gaya-belajar/visual.png',
      desc: 'Kamu paling mudah memahami materi melalui gambar, diagram, warna, dan catatan terstruktur.',
      tips: [
        'Gunakan mind map atau diagram alur untuk merangkum bab yang padat.',
        'Tandai poin penting dengan 2–3 warna stabilo agar cepat diingat.',
        'Manfaatkan video pembelajaran atau infografis saat mempelajari topik baru.'
      ]
    },
    A: {
      name: 'Auditori',
      icon: 'assets/images/gaya-belajar/auditori.png',
      desc: 'Kamu lebih cepat menangkap informasi melalui penjelasan lisan, diskusi, dan mendengarkan materi.',
      tips: [
        'Baca catatan penting dengan suara pelan atau jelaskan ulang materi seolah mengajari teman.',
        'Ikuti diskusi kelompok atau tanya jawab setelah kelas selesai.',
        'Dengarkan rekaman penjelasan atau podcast edukasi saat mengulang materi.'
      ]
    },
    K: {
      name: 'Kinestetik',
      icon: 'assets/images/gaya-belajar/kinestetik.png',
      desc: 'Kamu belajar paling efektif dengan mencoba langsung, praktik, simulasi, dan aktivitas fisik.',
      tips: [
        'Langsung kerjakan latihan soal, eksperimen, atau simulasi setelah membaca teori singkat.',
        'Belajar dengan sesi fokus pendek (25 menit) diselingi jeda bergerak sebentar.',
        'Tulis ulang ringkasan dengan tangan atau buat kartu flashcard fisik.'
      ]
    }
  };

  window.submitIdentityForm = function (event) {
    event.preventDefault();
    var fullname = document.getElementById('input-fullname').value.trim();
    var email = document.getElementById('input-email').value.trim();
    var isValid = true;

    clearFieldError('fullname');
    clearFieldError('email');

    if (!fullname) {
      setFieldError('fullname', 'Nama lengkap wajib diisi.');
      isValid = false;
    } else if (fullname.length < 2) {
      setFieldError('fullname', 'Nama lengkap minimal terdiri dari 2 karakter.');
      isValid = false;
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email) {
      setFieldError('email', 'Alamat email wajib diisi.');
      isValid = false;
    } else if (!emailRegex.test(email)) {
      setFieldError('email', 'Format alamat email tidak valid. Contoh: nama@email.com');
      isValid = false;
    }

    if (isValid) {
      var counts = { V: 0, A: 0, K: 0 };
      answers.forEach(function (type) {
        if (type && counts.hasOwnProperty(type)) {
          counts[type] += 1;
        }
      });

      var total = QUESTIONS.length;
      var pctV = Math.round((counts.V / total) * 100);
      var pctA = Math.round((counts.A / total) * 100);
      var pctK = Math.round((counts.K / total) * 100);

      document.getElementById('score-v-label').textContent = pctV + '% (' + counts.V + '/' + total + ')';
      document.getElementById('score-v-bar').style.width = pctV + '%';
      document.getElementById('score-a-label').textContent = pctA + '% (' + counts.A + '/' + total + ')';
      document.getElementById('score-a-bar').style.width = pctA + '%';
      document.getElementById('score-k-label').textContent = pctK + '% (' + counts.K + '/' + total + ')';
      document.getElementById('score-k-bar').style.width = pctK + '%';

      var maxCount = Math.max(counts.V, counts.A, counts.K);
      var topTypes = ['V', 'A', 'K'].filter(function (t) {
        return counts[t] === maxCount;
      });

      var styleNames = topTypes.map(function (t) { return STYLE_INFO[t].name; });
      var styleTitle = styleNames.length > 1
        ? 'Kombinasi ' + styleNames.join(' & ')
        : 'Gaya Belajar ' + styleNames[0];
      var styleDesc = styleNames.length > 1
        ? 'Kamu memiliki kecenderungan seimbang antara gaya belajar ' + styleNames.join(' dan ') + '. Gabungkan metode visual, lisan, atau praktik sesuai kebutuhan materimu.'
        : STYLE_INFO[topTypes[0]].desc;

      var tips = [];
      topTypes.forEach(function (t) {
        tips = tips.concat(STYLE_INFO[t].tips.slice(0, topTypes.length > 1 ? 2 : 3));
      });

      var tipsList = document.getElementById('result-tips-list');
      tipsList.innerHTML = '';
      tips.forEach(function (tipText) {
        var li = document.createElement('li');
        li.className = 'flex items-start gap-2.5';
        var icon = document.createElement('span');
        icon.className = 'material-symbols-outlined text-[18px] text-light-secondary shrink-0 mt-0.5';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = 'check_circle';
        var span = document.createElement('span');
        span.textContent = tipText;
        li.appendChild(icon);
        li.appendChild(span);
        tipsList.appendChild(li);
      });

      document.getElementById('sent-fullname').textContent = fullname;
      document.getElementById('sent-email').textContent = email;
      document.getElementById('result-user-name').textContent = fullname;
      document.getElementById('result-user-email').textContent = email;
      document.getElementById('result-style-icon').src = STYLE_INFO[topTypes[0]].icon;
      document.getElementById('result-style-title').textContent = styleTitle;
      document.getElementById('result-style-desc').textContent = styleDesc;
      showStep('sent');
    }
  };

  renderQuestion();
})();
