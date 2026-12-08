const allPages = document.querySelectorAll("[data-page]");
const allPageBtn = document.querySelectorAll("[data-btn]");
const allChoices = document.querySelectorAll("[data-choice]");
const allLabels = document.querySelectorAll("[data-label]");
const clearBtn = document.getElementById("clear-btn");
const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");
const answers = [];
const items = [
    {
        question: "What's your favorite color?",
        choice1: "Red",
        choice2: "Green",
        choice3: "Blue",
        choice4: "Yellow",
    },
    {
        question: "What's your favorite game?",
        choice1: "Minecraft",
        choice2: "Roblox",
        choice3: "Stardew Valley",
        choice4: "Terraria",
    }
];
let questionIdx = 0;

allPageBtn.forEach(btn => {
    btn.addEventListener("click" ,(event) => {
        allPages.forEach(page => {page.hidden = btn.dataset.btn !== page.dataset.page;});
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
    prevBtn.hidden = questionIdx === 0;
    allChoices.forEach(choice => {choice.checked = choice.value === answers[questionIdx];});
    document.getElementById("question").innerText = `${questionIdx + 1}. ${items[questionIdx].question}`;
    allLabels.forEach(label => {
        label.innerText = items[questionIdx][label.dataset.label];
    });
})

prevBtn.addEventListener("click", () => {
    questionIdx--;
    if (questionIdx < 0) {
        questionIdx = 0;
        return;
    }
    prevBtn.hidden = questionIdx === 0;
    allChoices.forEach(choice => {choice.checked = choice.value === answers[questionIdx];});
    document.getElementById("question").innerText = `${questionIdx + 1}. ${items[questionIdx].question}`;
    allLabels.forEach(label => {
        label.innerText = items[questionIdx][label.dataset.label];
    });
})