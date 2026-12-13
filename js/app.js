const allPages = document.querySelectorAll("[data-page]");
const allPageBtn = document.querySelectorAll("[data-btn]");
const allChoices = document.querySelectorAll("[data-choice]");
const allLabels = document.querySelectorAll("[data-label]");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const prevBtn = document.getElementById("prev-btn");
const answerError = document.getElementById("answer-error");
const lang = "th";
let questionIdx = 0;
let translator = translation[lang];
let items = translator.questions;
const answers = Array(items.length).fill(null);

function isLastQuestion() {
    return questionIdx === items.length - 1;
}

function renderQuestion(idx) {
    prevBtn.hidden = questionIdx === 0;
    nextBtn.hidden = isLastQuestion();
    submitBtn.hidden = !isLastQuestion();
    if (!Number.isInteger(idx)) {
        idx = questionIdx;
    }
    allChoices.forEach(choice => {choice.checked = choice.value === answers[idx];});
    document.getElementById("question").innerText = `${idx + 1}. ${items[idx].question}`;
    allLabels.forEach(label => {
        label.innerText = items[idx][label.dataset.label];
    });
    answerError.hidden = true;
}

function renderPage(page) {
    document.getElementById("home-btn").hidden = page === "home";
    allPages.forEach(p => {
        p.hidden = page !== p.dataset.page;
    });
}

function getMostFrequent() {
  if (answers.length === 0) return null;

  const counts = {};
  let maxItem = answers[0];
  let maxCount = 0;

  for (const item of answers) {
    counts[item] = (counts[item] || 0) + 1;

    if (counts[item] > maxCount) {
      maxCount = counts[item];
      maxItem = item;
    }
  }

  return maxItem;
}

function getMissingAnswers() {
    return answers.reduce((acc, el, index) => {
        if (el === null) acc.push(index);
        return acc;
    }, []); 
}

allPageBtn.forEach(btn => {
    btn.addEventListener("click" ,(event) => {
        if (btn.dataset.btn === "home") {
            answers.fill(null);
            questionIdx = 0;
            renderQuestion(0);
        }
        renderPage(btn.dataset.btn)
    });
});

allChoices.forEach(choice => {
    choice.addEventListener("click", () => {
        allChoices.forEach(c => {c.checked = c === choice;});
        answers[questionIdx] = choice.value;
    });
});

nextBtn.addEventListener("click", () => {
    questionIdx++;
    if (questionIdx >= items.length) {
        questionIdx = items.length - 1;
        return;
    }
    renderQuestion(questionIdx);
});

prevBtn.addEventListener("click", () => {
    questionIdx--;
    if (questionIdx < 0) {
        questionIdx = 0;
        return;
    }
    renderQuestion(questionIdx);
});

submitBtn.addEventListener("click", () => {
    const missings = getMissingAnswers();
    if (missings.length > 0) {
        answerError.innerHTML = `<span class="text-danger">* กรุณาตอบข้อ ${missings.map((num) => num + 1).join(", ")} ก่อนส่งคำตอบน้าาาา~</span>`
        answerError.hidden = false;
        return;
    }
    let maxAnswer = translator[`max${getMostFrequent(answers)}`]
    document.getElementById("result-title").innerText = maxAnswer.title;
    document.getElementById("result-description").innerText = maxAnswer.description;
    document.getElementById("result-img").src = maxAnswer.image
    renderPage("ending");
});

renderQuestion(0);