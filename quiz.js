const questions = document.querySelectorAll(".question");
const scoreEl = document.getElementById("score");

let score = 0;

questions.forEach(question => {
    const answers = question.querySelectorAll("li");
    const correctAnswer = question.querySelector(".good");

    answers.forEach(answer => {
        answer.addEventListener("click", () => {

            // Prevent answering twice
            if (question.classList.contains("answered")) return;
            question.classList.add("answered");

            if (answer === correctAnswer) {
                answer.classList.add("correct");
                score++;
                scoreEl.textContent = score;
            } else {
                answer.classList.add("wrong");
                correctAnswer.classList.add("correct");
            }

            // Disable all answers
            answers.forEach(a => a.classList.add("disabled"));
        });
    });
});
