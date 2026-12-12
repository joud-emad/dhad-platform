/* =========================================
   1. قاعدة البيانات المعرفية للمنصة
   ========================================= */
const quotesData = [
  {
    text: "«إِنَّ الَّذِي مَلَأَ اللُّغَاتِ مَحَاسِنًا جَعَلَ الجَمَالَ وَسِرَّهُ فِي الضَّادِ»",
    author: "أحمد شوقي"
  },
  {
    text: "«وَسِعْتُ كِتَابَ اللهِ لَفْظًا وَغَايَةً وَمَا ضِقْتُ عَنْ آيٍ بِهِ وَعِظَاتِ»",
    author: "حافظ إبراهيم (على لسان اللغة العربية)"
  },
  {
    text: "«ما ذلّت لغة شعب إلا ذلّ، ولا انحطّت إلا كان أمره في ذهاب وإدبار»",
    author: "مصطفى صادق الرافعي"
  },
  {
    text: "«الكتاب وعاء مُلئ علماً، وظرف حُشي ظَرفاً، وإناء شُحن مزاحاً وجدّاً»",
    author: "الجاحظ"
  },
  {
    text: "«إن العربية ليست لغة ماضٍ تليد فحسب، بل هي لغة علم وفكر وإبداع متجدد»",
    author: "مجمع اللغة العربية"
  }
];

const authorsData = [
  {
    name: "الجاحظ (عمرو بن بحر)",
    era: "تراثي",
    years: "159 هـ – 255 هـ",
    field: "إمام النثر العربي والأدب الموسوعي",
    bio: "أحد أعظم كتّاب العربية في العصر العباسي، جمع بين دقة الملاحظة العلمية وخفة الروح الأدبية، وأسس أسلوب الاستطراد الموسوعي الذي يجمع بين الفائدة والمتعة.",
    masterpiece: "البيان والتبيين • الحيوان"
  },
  {
    name: "سيبويه (عمرو بن عثمان)",
    era: "تراثي",
    years: "148 هـ – 180 هـ",
    field: "إمام النحاة ومؤسس علم النحو",
    bio: "العالم اللغوي الفذ الذي وضع أول منهج علمي شامل لضبط قواعد اللغة العربية وتحليل تراكيبها وأصواتها، فصار عمله المرجع الأول لكل من جاء بعده.",
    masterpiece: "الكتاب"
  },
  {
    name: "ابن منظور",
    era: "تراثي",
    years: "630 هـ – 711 هـ",
    field: "علامة المعاجم واللغة",
    bio: "أديب ومؤرخ ولغوي أفنى عمره في جمع شتات اللغة العربية وتنسيق مفرداتها وشواهدها من القرآن الكريم والحديث والشعر في موسوعة معجمية خالدة.",
    masterpiece: "لسان العرب"
  },
  {
    name: "طه حسين",
    era: "حديث",
    years: "1889 م – 1973 م",
    field: "عميد الأدب العربي والنقد الحديث",
    bio: "أحد أبرز رواد النهضة الأدبية والفكرية في العالم العربي، تميز بأسلوبه النثري الموسيقي المؤثر، وأسهم في تجديد الدراسات الأدبية والنقدية.",
    masterpiece: "الأيام • في الأدب الجاهلي"
  },
  {
    name: "نجيب محفوظ",
    era: "حديث",
    years: "1911 م – 2006 م",
    field: "رائد الرواية العربية (جائزة نوبل)",
    bio: "أول أديب عربي ينال جائزة نوبل في الأدب، نقل الرواية العربية إلى آفاق العالمية عبر تصويره العميق للإنسان والمجتمع والتاريخ بلغة رصينة.",
    masterpiece: "الثلاثية • أولاد حارتنا"
  },
  {
    name: "مصطفى صادق الرافعي",
    era: "حديث",
    years: "1880 م – 1937 م",
    field: "أديب البيان والبلاغة",
    bio: "كاتب وشاعر عُرف بجزالة اللفظ وسموّ المعنى والدفاع عن أصالة اللغة العربية وبيان القرآن، وترك بصمة راسخة في النثر الأدبي الرفيع.",
    masterpiece: "وحي القلم • تاريخ آداب العرب"
  }
];

const booksData = [
  {
    title: "البيان والتبيين",
    author: "الجاحظ",
    category: "الأدب والبلاغة",
    shortDesc: "موسوعة أدبية وبلاغية تبحث في أسرار الفصاحة والخطابة وحسن التعبير عند العرب.",
    fullSummary: "يُعد كتاب «البيان والتبيين» من أمهات كتب الأدب العربي الأربعة، حيث تناول فيه الجاحظ أصول البلاغة العربية، ومقاييس جودة الكلام، وأخبار الخطباء والشعراء، موضحاً العلاقة الوثيقة بين وضوح الفكرة وجمال العبارة.",
    excerpt: "«ومدار الأمر والغاية التي إليها يجري القائل والسامع، إنما هو الفهم والإفهام؛ فبأي شيء بلغت الإفهام وأوضحت عن المعنى، فذلك هو البيان في ذلك الموضع»."
  },
  {
    title: "الكتاب",
    author: "سيبويه",
    category: "اللغة والنحو",
    shortDesc: "أول كتاب منهجي يجمع قواعد النحو والصرف والأصوات في اللغة العربية.",
    fullSummary: "بلغ من جلالة هذا المؤلف وعظمته في نفوس العلماء أنهم أطلقوا عليه «الكتاب» دون حاجة إلى وصف آخر، وقد استقرأ فيه سيبويه كلام العرب الفصيح وقعد قواعد الإعراب والتراكيب بدقة لغوية مذهلة.",
    excerpt: "«هذا باب علم ما الكلم من العربية: فالكلم اسم وفعل وحرف جاء لمعنى ليس باسم ولا فعل»."
  },
  {
    title: "لسان العرب",
    author: "ابن منظور",
    category: "اللغة والنحو",
    shortDesc: "أشمل معجم لغوي تراثي يحفظ مفردات العربية وجذورها وشواهدها الشعرية.",
    fullSummary: "جمع فيه ابن منظور خمسة من أمهات المعاجم السابقة له، ورتبه على أواخر الكلمات (القافية)، فصار ديواناً جامعاً للغة العربية يحفظ ثروتها اللفظية من الضياع.",
    excerpt: "«إنني لم أرَ في كتب اللغة أجمل من تهذيب اللغة للأزهري، ولا أكمل من المحكم لابن سيده، فجمعتهما في هذا الكتاب»."
  },
  {
    title: "كليلة ودمنة",
    author: "عبد الله بن المقفع",
    category: "الأدب والبلاغة",
    shortDesc: "حكايات رمزية خالدة في الحكمة والسياسة والأخلاق صيغت بأسلوب عربي بديع.",
    fullSummary: "ترجمه وصاغه ابن المقفع بأسلوب عربي رفيع جعله نموذجاً يحتذى في النثر الفني، حيث تُساق الحكم والمواعظ على ألسنة الطير والحيوان بأسلوب مشوق يجمع بين المتعة والعبرة.",
    excerpt: "«إن العاقل لا ييأس من منافع الرأي، ولا يدع التماس الحيلة فيما يدرك به حاجته»."
  },
  {
    title: "الأيام",
    author: "طه حسين",
    category: "الرواية والسيرة",
    shortDesc: "سيرة ذاتية أدبية ملهمة تروي قصة تحدي الإعاقة وطلب العلم بأسلوب إنساني مؤثر.",
    fullSummary: "يروي طه حسين في هذا الكتاب مسيرته منذ طفولته في القرية وحتى دراسته في الأزهر والسوربون، مقدماً لوحة اجتماعية وأدبية صادقة تجسد قوة الإرادة والعلم.",
    excerpt: "«لم يكن يقدر أن العلم بحر لا ساحل له، ولم يكن يقدر أن سيجد في طلبه من المشقة والعناء ما وجد»."
  },
  {
    title: "الثلاثية (بين القصرين)",
    author: "نجيب محفوظ",
    category: "الرواية والسيرة",
    shortDesc: "ملحمة روائية ترصد التحولات الاجتماعية والوطنية عبر أجيال متعاقبة.",
    fullSummary: "تُعد الثلاثية ذروة الرواية الواقعية العربية، حيث نجح نجيب محفوظ في بناء شخصيات حية ولغة سردية متقنة توثق تفاصيل الحياة والتحولات الفكرية والاجتماعية بدقة فنية عالية.",
    excerpt: "«إن الحياة لا تتوقف عند حزن، ولا تنتهي عند عثرة، بل تمضي كالنهر في مجراه الدائم»."
  }
];

const quizQuestions = [
  {
    question: "من هو المؤلف الذي أُطلق على كتابه في النحو اسم «الكتاب» لعظمته ومكانته؟",
    options: ["الجاحظ", "سيبويه", "ابن منظور", "الفراهيدي"],
    correct: 1,
    explanation: "إجابة صحيحة! وضع سيبويه «الكتاب» ليكون المرجع التأسيسي الأول في علم النحو العربي."
  },
  {
    question: "ما الحرف الذي تنفرد به اللغة العربية صوتياً وتُعرف بلُغته؟",
    options: ["حرف القاف", "حرف العين", "حرف الضاد", "حرف الظاء"],
    correct: 2,
    explanation: "أحسنت! تُلقب العربية بـ «لغة الضاد» لصعوبة نطق هذا الصوت في اللغات الأخرى."
  },
  {
    question: "من مؤلف كتاب «البيان والتبيين» وأحد أئمة النثر العربي في العصر العباسي؟",
    options: ["الجاحظ", "طه حسين", "نجيب محفوظ", "ابن المقفع"],
    correct: 0,
    explanation: "رائع! الجاحظ هو مؤلف «البيان والتبيين» وكتاب «الحيوان»."
  },
  {
    question: "أيٌّ من الكتب التالية يُعد معجماً لغوياً شاملاً ألّفه ابن منظور؟",
    options: ["كليلة ودمنة", "لسان العرب", "الأيام", "وحي القلم"],
    correct: 1,
    explanation: "صحيح! «لسان العرب» لابن منظور من أشهر وأشمل المعاجم العربية."
  },
  {
    question: "في أي يوم من كل عام يحتفي العالم باليوم العالمي للغة العربية؟",
    options: ["18 ديسمبر", "1 مارس", "21 فبراير", "15 أكتوبر"],
    correct: 0,
    explanation: "إجابة دقيقة! يوافق 18 ديسمبر ذكرى اعتماد العربية لغة رسمية في الأمم المتحدة عام 1973م."
  },
  {
    question: "من الأديب العربي الحائز على جائزة نوبل في الأدب ومؤلف «الثلاثية»؟",
    options: ["مصطفى صادق الرافعي", "أحمد شوقي", "نجيب محفوظ", "عباس العقاد"],
    correct: 2,
    explanation: "ممتاز! نال نجيب محفوظ جائزة نوبل في الأدب عام 1988م."
  }
];

/* =========================================
   2. التنقل بين الأقسام (Navigation)
   ========================================= */
const navButtons = document.querySelectorAll(".nav-btn");
const pageSections = document.querySelectorAll(".page-section");

function switchSection(targetId) {
  navButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.target === targetId);
  });
  pageSections.forEach(sec => {
    sec.classList.toggle("active", sec.id === targetId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

navButtons.forEach(btn => {
  btn.addEventListener("click", () => switchSection(btn.dataset.target));
});

/* =========================================
   3. الاقتباس المتجدد في الصفحة الرئيسية
   ========================================= */
let quoteIndex = 0;
const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");

newQuoteBtn.addEventListener("click", () => {
  quoteIndex = (quoteIndex + 1) % quotesData.length;
  quoteTextEl.textContent = quotesData[quoteIndex].text;
  quoteAuthorEl.textContent = `— ${quotesData[quoteIndex].author}`;
});

/* =========================================
   4. عرض وبحث وفلترة المؤلفين
   ========================================= */
const authorsGrid = document.getElementById("authors-grid");
const authorSearch = document.getElementById("author-search");
const authorFilterBtns = document.querySelectorAll("#author-filters .filter-btn");
let currentEra = "all";

function renderAuthors() {
  const query = authorSearch.value.trim().toLowerCase();
  const filtered = authorsData.filter(author => {
    const matchEra = currentEra === "all" || author.era === currentEra;
    const matchText =
      author.name.toLowerCase().includes(query) ||
      author.field.toLowerCase().includes(query) ||
      author.bio.toLowerCase().includes(query);
    return matchEra && matchText;
  });

  if (filtered.length === 0) {
    authorsGrid.innerHTML = `<p>لا توجد نتائج مطابقة لبحثك.</p>`;
    return;
  }

  authorsGrid.innerHTML = filtered
    .map(
      author => `
      <article class="item-card">
        <div>
          <span class="card-tag">العصر ال${author.era} • ${author.years}</span>
          <h3>${author.name}</h3>
          <div class="item-meta">${author.field}</div>
          <p class="item-desc">${author.bio}</p>
        </div>
        <div class="item-highlight">
          <strong>أبرز المؤلفات:</strong> ${author.masterpiece}
        </div>
      </article>
    `
    )
    .join("");
}

authorSearch.addEventListener("input", renderAuthors);
authorFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    authorFilterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentEra = btn.dataset.era;
    renderAuthors();
  });
});

/* =========================================
   5. عرض وبحث وفلترة الكتب + النافذة المنبثقة
   ========================================= */
const booksGrid = document.getElementById("books-grid");
const bookSearch = document.getElementById("book-search");
const bookFilterBtns = document.querySelectorAll("#book-filters .filter-btn");
let currentCategory = "all";

function renderBooks() {
  const query = bookSearch.value.trim().toLowerCase();
  const filtered = booksData.filter(book => {
    const matchCat = currentCategory === "all" || book.category === currentCategory;
    const matchText =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.shortDesc.toLowerCase().includes(query);
    return matchCat && matchText;
  });

  if (filtered.length === 0) {
    booksGrid.innerHTML = `<p>لا توجد كتب مطابقة لبحثك.</p>`;
    return;
  }

  booksGrid.innerHTML = filtered
    .map(book => {
      const originalIndex = booksData.indexOf(book);
      return `
        <article class="item-card">
          <div>
            <span class="card-tag">${book.category}</span>
            <h3>${book.title}</h3>
            <div class="item-meta">تأليف: ${book.author}</div>
            <p class="item-desc">${book.shortDesc}</p>
          </div>
          <button class="card-action-btn" onclick="openBookModal(${originalIndex})">
            قراءة التحليل والاقتباس
          </button>
        </article>
      `;
    })
    .join("");
}

bookSearch.addEventListener("input", renderBooks);
bookFilterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    bookFilterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentCategory = btn.dataset.category;
    renderBooks();
  });
});

const bookModal = document.getElementById("book-modal");
const closeModalBtn = document.getElementById("close-modal");

function openBookModal(index) {
  const book = booksData[index];
  document.getElementById("modal-category").textContent = book.category;
  document.getElementById("modal-title").textContent = book.title;
  document.getElementById("modal-author").textContent = `المؤلف: ${book.author}`;
  document.getElementById("modal-summary").textContent = book.fullSummary;
  document.getElementById("modal-excerpt").textContent = book.excerpt;
  bookModal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", () => bookModal.classList.add("hidden"));
bookModal.addEventListener("click", e => {
  if (e.target === bookModal) bookModal.classList.add("hidden");
});

/* =========================================
   6. منطق الاختبار التفاعلي (Quiz Engine)
   ========================================= */
let currentQIndex = 0;
let score = 0;
let isFinished = false;

const quizCounter = document.getElementById("quiz-counter");
const quizScoreLive = document.getElementById("quiz-score-live");
const progressFill = document.getElementById("progress-fill");
const questionText = document.getElementById("question-text");
const optionsList = document.getElementById("options-list");
const feedbackBox = document.getElementById("feedback-box");
const nextQuestionBtn = document.getElementById("next-question-btn");

function loadQuestion() {
  isFinished = false;
  const q = quizQuestions[currentQIndex];
  quizCounter.textContent = `السؤال ${currentQIndex + 1} من ${quizQuestions.length}`;
  quizScoreLive.textContent = `النقاط: ${score}`;
  progressFill.style.width = `${((currentQIndex + 1) / quizQuestions.length) * 100}%`;

  questionText.textContent = q.question;
  feedbackBox.classList.add("hidden");
  nextQuestionBtn.classList.add("hidden");

  optionsList.innerHTML = q.options
    .map(
      (opt, i) => `
      <button class="option-btn" onclick="selectAnswer(${i}, this)">${opt}</button>
    `
    )
    .join("");
}

function selectAnswer(selectedIndex, btnEl) {
  const q = quizQuestions[currentQIndex];
  const allOptionBtns = document.querySelectorAll(".option-btn");

  allOptionBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.correct) btn.classList.add("correct");
  });

  if (selectedIndex === q.correct) {
    score++;
    quizScoreLive.textContent = `النقاط: ${score}`;
  } else {
    btnEl.classList.add("wrong");
  }

  feedbackBox.textContent = q.explanation;
  feedbackBox.classList.remove("hidden");
  nextQuestionBtn.textContent =
    currentQIndex === quizQuestions.length - 1 ? "عرض النتيجة النهائية" : "السؤال التالي ←";
  nextQuestionBtn.classList.remove("hidden");
}

function showQuizResult() {
  isFinished = true;
  const percentage = Math.round((score / quizQuestions.length) * 100);
  let rating = "ممتاز! حصيلتك اللغوية والأدبية رائعة.";
  if (percentage < 50) rating = "محاولة جيدة! استكشف قسم الكتب والمؤلفين ثم أعد التحدي.";
  else if (percentage < 85) rating = "جيد جداً! لديك معرفة متميزة باللغة العربية وأعلامها.";

  questionText.textContent = `انتهى التحدي! نتيجتك: ${score} من ${quizQuestions.length} (${percentage}%)`;
  optionsList.innerHTML = `
    <div class="item-highlight" style="font-size: 1.05rem;">
      <strong>التقييم:</strong> ${rating}
    </div>
  `;
  feedbackBox.classList.add("hidden");
  nextQuestionBtn.textContent = "إعادة الاختبار ↻";
  nextQuestionBtn.classList.remove("hidden");
}

nextQuestionBtn.addEventListener("click", () => {
  if (isFinished) {
    currentQIndex = 0;
    score = 0;
    loadQuestion();
    return;
  }

  currentQIndex++;
  if (currentQIndex < quizQuestions.length) {
    loadQuestion();
  } else {
    showQuizResult();
  }
});

// تشغيل الدوال الابتدائية عند فتح الصفحة
renderAuthors();
renderBooks();
loadQuestion();
