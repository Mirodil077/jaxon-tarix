// LOADER
window.onload = () => {
  setTimeout(() => {
    document.getElementById("loader").style.display = "none";
  }, 1200);
};

// MOBILE MENU
let menuBtn = document.getElementById("menuBtn");
let navLinks = document.getElementById("navLinks");

menuBtn.onclick = () => {
  navLinks.classList.toggle("active");
};

// FACT GENERATOR
let facts = [
  "Hindistonda 0 soni birinchi marta matematikada ishlatilgan.",
  "Xitoyda qog‘oz milodiy 105-yilda ixtiro qilingan.",
  "Ind vodiysi shaharlari kanalizatsiya tizimiga ega bo‘lgan.",
  "Buyuk Xitoy devori uzunligi 21 ming km dan oshadi.",
  "Ashoka buddizmni davlat dini sifatida qo‘llab-quvvatlagan.",
  "Xitoyda kompas va porox qadim zamonlarda yaratilgan.",
  "Hindistonda Ayurveda tibbiyoti dunyodagi eng qadimgi tibbiyot tizimlaridan biridir."
];

function generateFact() {
  let randomIndex = Math.floor(Math.random() * facts.length);
  document.getElementById("factText").innerText = facts[randomIndex];
}

generateFact();

// QUIZ DATA
let quizData = [
  {
    question: "Ind vodiysi sivilizatsiyasining mashhur shaharlari qaysilar?",
    answers: ["Rim va Afina", "Harappa va Mohenjo-Daro", "Qohira va Iskandariya", "Pekin va Shanxay"],
    correct: 1
  },
  {
    question: "Buyuk Xitoy devori qaysi sulola davrida qurila boshlagan?",
    answers: ["Mauriya", "Qin", "Gupta", "Umaviylar"],
    correct: 1
  },
  {
    question: "Konfutsiy ta’limoti nimaga asoslangan?",
    answers: ["Axloq va tartib", "Harbiy kuch", "Soliq tizimi", "Raqobat"],
    correct: 0
  },
  {
    question: "Ashoka qaysi imperiyada hukmronlik qilgan?",
    answers: ["Rim", "Mauriya", "Chjou", "Qin"],
    correct: 1
  },
  {
    question: "Xitoyning Buyuk Ipak yo‘li nima uchun mashhur?",
    answers: ["Savdo va madaniy almashinuv", "Urushlar", "Qishloq xo‘jaligi", "Dengiz sayohati"],
    correct: 0
  }
];

let currentQuestion = 0;

function loadQuestion() {
  document.getElementById("quizResult").innerText = "";
  document.getElementById("question").innerText = quizData[currentQuestion].question;

  document.getElementById("a0").innerText = quizData[currentQuestion].answers[0];
  document.getElementById("a1").innerText = quizData[currentQuestion].answers[1];
  document.getElementById("a2").innerText = quizData[currentQuestion].answers[2];
  document.getElementById("a3").innerText = quizData[currentQuestion].answers[3];
}

loadQuestion();

function checkAnswer(answerIndex) {
  if (answerIndex === quizData[currentQuestion].correct) {
    document.getElementById("quizResult").innerText = "✅ To‘g‘ri javob! Zo‘r!";
    document.getElementById("quizResult").style.color = "#00ff87";
  } else {
    document.getElementById("quizResult").innerText = "❌ Noto‘g‘ri javob! Yana urinib ko‘ring!";
    document.getElementById("quizResult").style.color = "red";
  }
}

function nextQuestion() {
  currentQuestion++;

  if (currentQuestion >= quizData.length) {
    currentQuestion = 0;
    alert("🎉 Test tugadi! Siz juda zo‘rsiz!");
  }

  loadQuestion();
}
