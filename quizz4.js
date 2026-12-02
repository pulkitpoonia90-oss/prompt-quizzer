
const quizQuestions = [
    { question: "What is the capital of India?", answer: "new delhi" },
    { question: "Which language is used for web development?", answer: "javascript" },
    { question: "What does HTML stand for?", answer: "hypertext markup language" },
    { question: "Which company developed JavaScript?", answer: "netscape" },
    { question: "What is 5 + 5?", answer: "10" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        userAnswer = (userAnswer || "").toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct Answer! Well done.");
        } else {
            alert("Wrong Answer! Correct answer: " +
                quizQuestions[i].answer);
        }
    }

    alert("Quiz Completed!\nYour Score: " +
        score + " / " + quizQuestions.length);

    console.log("Final Score: " + score + " / " + quizQuestions.length);
}

runQuiz();
