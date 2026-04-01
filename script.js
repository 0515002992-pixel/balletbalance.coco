// PODCAST
function togglePodcast() {
  document.getElementById("podcast").classList.toggle("hidden");
}

// QUOTES
const quotes = [
  {
    text: "I do not try to dance better than anyone else. I only try to dance better than myself.",
    author: "Mikhail Baryshnikov"
  },
  {
    text: "Be strong, be fearless, be beautiful.",
    author: "Misty Copeland"
  },
  {
    text: "Don’t think, dear. Just do.",
    author: "George Balanchine"
  },
  {
    text: "No one can arrive from being talented alone.",
    author: "Anna Pavlova"
  },
  {
    text: "The truest expression of a people is in its dance.",
    author: "Agnes de Mille"
  }
];

function showQuote() {
  const q = quotes[Math.floor(Math.random() * quotes.length)];
  const el = document.getElementById("quote");

  el.innerHTML = `"${q.text}"<br><i>- ${q.author}</i>`;
  el.classList.remove("hidden");
}

// MINI GAME (10 QUESTIONS)
let step = 0;
let score = 0;

const questions = [
  { text: "Training hours per day?", options: [{text:"1–2 hrs",value:1},{text:"5+ hrs",value:0}] },
  { text: "Sleep per night?", options: [{text:"7–9 hrs",value:1},{text:"4–5 hrs",value:0}] },
  { text: "Rest days?", options: [{text:"1–2 days",value:1},{text:"No rest",value:0}] },
  { text: "Constant fatigue?", options: [{text:"No",value:1},{text:"Yes",value:0}] },
  { text: "Muscle soreness lasting days?", options: [{text:"No",value:1},{text:"Yes",value:0}] },
  { text: "Stretch after class?", options: [{text:"Yes",value:1},{text:"No",value:0}] },
  { text: "Eat properly after training?", options: [{text:"Yes",value:1},{text:"No",value:0}] },
  { text: "Compare yourself to others?", options: [{text:"No",value:1},{text:"Yes",value:0}] },
  { text: "Ignore pain?", options: [{text:"No",value:1},{text:"Yes",value:0}] },
  { text: "Feel stressed about training?", options: [{text:"No",value:1},{text:"Yes",value:0}] }
];

function startGame() {
  step = 0;
  score = 0;
  document.getElementById("result").innerHTML = "";
  nextQuestion();
}

function nextQuestion() {
  if (step >= questions.length) {
    showResult();
    return;
  }

  const q = questions[step];
  document.getElementById("question").innerText = q.text;

  const choicesDiv = document.getElementById("choices");
  choicesDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option.text;

    btn.onclick = () => {
      score += option.value;
      step++;
      nextQuestion();
    };

    choicesDiv.appendChild(btn);
  });
}

function showResult() {
  const dancer = document.getElementById("dancer");
  const result = document.getElementById("result");

  if (score >= 8) {
    dancer.innerHTML = "🩰😊";
    result.innerHTML = "Sophie is a healthy, balanced dancer 💖";
  } else if (score >= 5) {
    dancer.innerHTML = "🩰😐";
    result.innerHTML = "Sophie is okay, but needs better balance ⚠️";
  } else {
    dancer.innerHTML = "🩰😵";
    result.innerHTML = "Sophie is overtrained! She needs rest 🚨";
  }
}
