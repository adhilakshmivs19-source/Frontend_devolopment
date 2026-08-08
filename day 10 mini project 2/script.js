let currentQuiz = [];
let score = 0;

function startQuiz(category) {

    currentQuiz = quizzes[category];

    document.getElementById("categoryPage").style.display = "none";
    document.getElementById("quizPage").style.display = "block";

    document.getElementById("quizTitle").innerHTML =
        category.toUpperCase() + " QUIZ";

    loadQuestions();
}

function loadQuestions() {

    const container = document.getElementById("questionContainer");

    container.innerHTML = "";

    currentQuiz.forEach((q, index) => {

        let html = `
        <div class="question">
            <h3>${index + 1}. ${q.question}</h3>
        `;

        q.options.forEach((option, i) => {

            html += `
            <label class="option">
                <input
                    type="radio"
                    name="q${index}"
                    value="${i}"
                    onchange="checkAnswer(this,${index},${i})">

                ${option}
            </label>
            `;

        });

        html += `
        <p id="result${index}"></p>
        </div>
        `;

        container.innerHTML += html;

    });

}

function checkAnswer(element, questionIndex, selectedOption) {

    const correctAnswer = currentQuiz[questionIndex].answer;

    const result = document.getElementById("result" + questionIndex);

    const options = document.getElementsByName("q" + questionIndex);

    options.forEach((radio) => {

        radio.disabled = true;

        radio.parentElement.classList.remove("correct");
        radio.parentElement.classList.remove("wrong");

    });

    if (selectedOption == correctAnswer) {

        element.parentElement.classList.add("correct");

        result.innerHTML =
            "<span style='color:green'><b>✔ Correct</b></span>";

        score++;

    } else {

        element.parentElement.classList.add("wrong");

        options[correctAnswer].parentElement.classList.add("correct");

        result.innerHTML =
            "<span style='color:red'><b>✖ Wrong</b></span><br><b>Correct Answer :</b> " +
            currentQuiz[questionIndex].options[correctAnswer];

    }

}

document.getElementById("submitBtn").addEventListener("click", function () {

    document.getElementById("score").innerHTML =
        "Your Score : " + score + " / " + currentQuiz.length;

});