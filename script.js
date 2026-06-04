let questions = [];

async function loadQuestions() {
    const res = await fetch("/questions");
    questions = await res.json();

    const quizDiv = document.getElementById("quiz");

    quizDiv.innerHTML = "";

    questions.forEach((q, index) => {
        let html = `
            <div class="question">
                <h3>${q.question}</h3>
        `;

        q.options.forEach(option => {
            html += `
                <label>
                    <input type="radio" name="q${index}" value="${option}">
                    ${option}
                </label>
                <br>
            `;
        });

        html += `</div>`;

        quizDiv.innerHTML += html;
    });
}

function submitQuiz() {
    let score = 0;

    questions.forEach((q, index) => {
        const selected = document.querySelector(
            `input[name="q${index}"]:checked`
        );

        if (selected && selected.value === q.answer) {
            score++;
        }
    });

    document.getElementById("score").innerText = score;
}

loadQuestions();