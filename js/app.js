const allPages = document.querySelectorAll("[data-page]");
const allPageBtn = document.querySelectorAll("[data-btn]");
const allChoices = document.querySelectorAll("[data-choice]");
const allLabels = document.querySelectorAll("[data-label]");
const clearBtn = document.getElementById("clear-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const prevBtn = document.getElementById("prev-btn");
const answerError = document.getElementById("answer-error");
const lang = "th";
let questionIdx = 0;
let translator = translation[lang];
let items = translator.questions;
const answers = Array(items.length).fill(undefined);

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
    allPages.forEach(p => {
        p.hidden = page !== p.dataset.page;
    });
}

function getMostFrequent(arr) {
  if (arr.length === 0) return null;

  const counts = {};
  let maxItem = arr[0];
  let maxCount = 0;

  for (const item of arr) {
    counts[item] = (counts[item] || 0) + 1;

    if (counts[item] > maxCount) {
      maxCount = counts[item];
      maxItem = item;
    }
  }

  return maxItem;
}

function isAllAnswer() {
    return !(answers.some(item => item === null || item === undefined || item === ""))
}

allPageBtn.forEach(btn => {
    btn.addEventListener("click" ,(event) => {
        if (btn.dataset.btn === "home") {
            answers.fill(undefined);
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

clearBtn.addEventListener("click", () => {
    allChoices.forEach(choice => {choice.checked = false;});
    answers[questionIdx] = undefined;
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
    if (!isAllAnswer()) {
        answerError.hidden = false;
        return;
    }
    let maxAnswer = translator[`max${getMostFrequent(answers)}`]
    document.getElementById("result-title").innerText = maxAnswer.title;
    document.getElementById("result-description").innerText = maxAnswer.description;
    renderPage("result");
});

renderQuestion(0);