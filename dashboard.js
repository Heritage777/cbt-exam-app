const loggedInEmail = localStorage.getItem("loggedInEmail");
const userDatabase = JSON.parse(localStorage.getItem("userArray") || "[]");
const authenticatedUser = userDatabase.find(user => user.userEmail === loggedInEmail);

if (localStorage.getItem("isLoggedIn") !== "true" || !authenticatedUser) {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loggedInEmail");
    localStorage.removeItem("loggedInUser");
    window.location.replace("login.html");
} else {
    let timerInterval;
    let correctCount = 0;
    let wrongCount = 0;
    let index = 0;
    let examStarted = false;
    let pickedAnswersArray = [];

    let questionDiv = document.getElementById("questionDiv");
    let buttons = document.getElementById("buttons");
    let output = document.getElementById("output");
    let nextButton = document.querySelector(".nextButton");
    let nameOfUser = document.getElementById("nameOfUser");
    let storedName = localStorage.getItem("loggedInUser");

    if (storedName && nameOfUser) {
        nameOfUser.textContent = storedName;
    }

    if (output) {
        output.style.display = "none";
    }

    const questionsArray = [
        {
            question: "Which company developed JavaScript?",
            options: ["Microsoft", "Netscape", "Sun Microsystems", "Oracle"],
            correctAnswerIndex: 1
        },
        {
            question: "What does HTML stand for?",
            options: ["Hyper Text Markup Language", "High Transfer Machine Language", "Hyperlink Text Management Language", "Home Tool Markup Language"],
            correctAnswerIndex: 0
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correctAnswerIndex: 1
        },
        {
            question: "Which symbol is used for single-line comments in JavaScript?",
            options: ["<!-- -->", "#", "//", "/* */"],
            correctAnswerIndex: 2
        },
        {
            question: "What will typeof null return in JavaScript?",
            options: ["null", "undefined", "object", "number"],
            correctAnswerIndex: 2
        },
        {
            question: "Which method converts JSON to a JavaScript object?",
            options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.toObject()"],
            correctAnswerIndex: 0
        },
        {
            question: "Which continent is the largest by land area?",
            options: ["Africa", "Europe", "Asia", "North America"],
            correctAnswerIndex: 2
        },
        {
            question: "Which keyword declares a block-scoped variable in JavaScript?",
            options: ["var", "let", "const", "both let and const"],
            correctAnswerIndex: 3
        },
        {
            question: "What is the result of 2 + \"2\" in JavaScript?",
            options: ["4", "22", "NaN", "undefined"],
            correctAnswerIndex: 1
        },
        {
            question: "Which array method adds an element to the end of an array?",
            options: ["push()", "pop()", "shift()", "unshift()"],
            correctAnswerIndex: 0
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Pablo Picasso", "Leonardo da Vinci", "Vincent van Gogh", "Michelangelo"],
            correctAnswerIndex: 1
        },
        {
            question: "Which operator checks both value and type equality in JavaScript?",
            options: ["==", "=", "!=", "==="],
            correctAnswerIndex: 3
        },
        {
            question: "What does DOM stand for?",
            options: ["Document Object Model", "Data Object Management", "Digital Ordinance Model", "Desktop Oriented Mode"],
            correctAnswerIndex: 0
        },
        {
            question: "Which function is used to delay execution in JavaScript?",
            options: ["setInterval()", "delay()", "setTimeout()", "wait()"],
            correctAnswerIndex: 2
        },
        {
            question: "What is the capital of Canada?",
            options: ["Toronto", "Ottawa", "Vancouver", "Montreal"],
            correctAnswerIndex: 1
        },
        {
            question: "Which JavaScript method removes the last element from an array?",
            options: ["shift()", "pop()", "slice()", "splice()"],
            correctAnswerIndex: 1
        },
        {
            question: "Which data type is NOT primitive in JavaScript?",
            options: ["string", "number", "boolean", "object"],
            correctAnswerIndex: 3
        },
        {
            question: "What is the output of Boolean(0) in JavaScript?",
            options: ["true", "false", "undefined", "NaN"],
            correctAnswerIndex: 1
        },
        {
            question: "Which company developed the React library?",
            options: ["Google", "Microsoft", "Facebook", "Twitter"],
            correctAnswerIndex: 2
        },
        {
            question: "Which method joins array elements into a string?",
            options: ["join()", "concat()", "combine()", "merge()"],
            correctAnswerIndex: 0
        }
    ];

    function setExamVisibility(isVisible) {
        const displayValue = isVisible ? "" : "none";
        if (questionDiv) questionDiv.style.display = isVisible ? "block" : "none";
        if (nextButton) nextButton.style.display = displayValue;
        if (buttons) buttons.style.display = displayValue;
    }

    setExamVisibility(false);

    if (buttons) {
        questionsArray.forEach((_, i) => {
            buttons.innerHTML += `<button type="button" class="numberButton">${i + 1}</button>`;
        });
    }

    window.addEventListener("load", function () {
        const currentUser = localStorage.getItem("loggedInUser");
        const savedPreview = localStorage.getItem(`userPreview_${currentUser}`);

        if (savedPreview && output) {
            clearInterval(timerInterval);
            const guidelines = document.querySelector(".guidelines");
            if (guidelines) guidelines.style.display = "none";
            setExamVisibility(false);

            output.style.display = "block";
            output.innerHTML = savedPreview;
        }
    });

    function startTimer() {
        clearInterval(timerInterval);
        let timeLeft = 15;
        const timer = document.getElementById("timer");
        if (!timer) return;

        timer.textContent = `${timeLeft} seconds left`;
        timer.style.color = "yellow";

        timerInterval = setInterval(() => {
            timeLeft--;
            timer.textContent = `${timeLeft} seconds left`;
            timer.style.color = timeLeft <= 5 ? "red" : "yellow";

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                const allButtons = document.querySelectorAll(".numberButton");
                if (allButtons[index]) {
                    allButtons[index].style.backgroundColor = "red";
                    allButtons[index].style.color = "white";
                }

                if (index < questionsArray.length - 1) {
                    nextQuestion();
                } else {
                    checkAnswer();
                    displayResult();
                }
            }
        }, 1000);
    }

    function displayQuestion() {
        if (!questionDiv) return;

        questionDiv.innerHTML = `
            <h1 id="timer" class="timer"></h1>
            <h2 id="number" class="number">Question ${index + 1}</h2>
            <h3 id="questionToAnswer" class="questionToAnswer">${questionsArray[index].question}</h3>
            <div class="answerDiv">
                <input type="radio" name="answer" class="answer" value="0">
                <label id="option1">${questionsArray[index].options[0]}</label>
            </div>
            <div class="answerDiv">
                <input type="radio" name="answer" class="answer" value="1">
                <label id="option2">${questionsArray[index].options[1]}</label>
            </div>
            <div class="answerDiv">
                <input type="radio" name="answer" class="answer" value="2">
                <label id="option3">${questionsArray[index].options[2]}</label>
            </div>
            <div class="answerDiv">
                <input type="radio" name="answer" class="answer" value="3">
                <label id="option4">${questionsArray[index].options[3]}</label>
            </div>
        `;
        startTimer();
    }

    function checkAnswer() {
        const selectedAnswer = document.querySelector('input[name="answer"]:checked');
        if (!selectedAnswer) {
            pickedAnswersArray[index] = "void";
            wrongCount++;
            return;
        }

        const userAnswer = +selectedAnswer.value;
        const correctAnswer = questionsArray[index].correctAnswerIndex;
        const labelText = selectedAnswer.nextElementSibling ? selectedAnswer.nextElementSibling.textContent : "void";
        pickedAnswersArray[index] = labelText;

        if (userAnswer === correctAnswer) {
            correctCount++;
        } else {
            wrongCount++;
        }
    }

    window.nextQuestion = function nextQuestion() {
        if (!examStarted) return;

        checkAnswer();

        const allButtons = document.querySelectorAll(".numberButton");
        if (allButtons[index]) {
            allButtons[index].style.backgroundColor = "red";
            allButtons[index].style.color = "white";
        }

        if (index < questionsArray.length - 1) {
            index++;
            displayQuestion();
        } else {
            clearInterval(timerInterval);
            if (confirm("You have reached the end. Submit your exam?")) {
                displayResult();
            }
        }
    };

    function displayResult() {
        if (!output) return;

        clearInterval(timerInterval);
        setExamVisibility(false);

        const total = correctCount + wrongCount;
        const percentage = total > 0 ? (correctCount / total) * 100 : 0;

        output.innerHTML = `
            <span class="outputHeader1">Official Transcript</span>
            <button type="button" onclick="window.print()" class="printButton" id="printButton">Download as PDF</button>
            <button type="button" onclick="logout()" class="logoutButton">logout</button>
            <p class="outputHeader2">Name: ${storedName}</p>
            <p class="outputHeader2">Correct Answers: ${correctCount}</p>
            <p class="outputHeader2">Total Questions: ${total}</p>
            <p class="outputHeader2">Percentage Remark: ${percentage}%</p><br>
        `;

        for (let i = 0; i < questionsArray.length; i++) {
            const correctAnswer = questionsArray[i].options[questionsArray[i].correctAnswerIndex];
            const userAnswer = pickedAnswersArray[i] ?? "void";
            const color = userAnswer === correctAnswer ? "aqua" : "red";

            output.innerHTML += `
                <div class="previewBox">
                    <h2 class="resultHeader">Question ${i + 1}</h2>
                    <h3>${questionsArray[i].question}</h3>
                    <div class="answerDiv"><input type="radio" disabled><label>${questionsArray[i].options[0]}</label></div>
                    <div class="answerDiv"><input type="radio" disabled><label>${questionsArray[i].options[1]}</label></div>
                    <div class="answerDiv"><input type="radio" disabled><label>${questionsArray[i].options[2]}</label></div>
                    <div class="answerDiv"><input type="radio" disabled><label>${questionsArray[i].options[3]}</label></div>
                    <p style="color: ${color}">You picked: ${userAnswer}</p>
                    <p style="color: aqua">Correct Answer: ${correctAnswer}</p>
                </div><br>
            `;
        }

        localStorage.setItem(`userPreview_${storedName}`, output.innerHTML);
        output.style.display = "block";
    }

    window.startTest = function startTest() {
        const acknowledgement = document.getElementById("acknowledgement");
        if (!acknowledgement || !acknowledgement.checked) {
            alert("Acknowledge the instructions");
            return;
        }

        localStorage.removeItem(`userPreview_${storedName}`);
        correctCount = 0;
        wrongCount = 0;
        index = 0;
        pickedAnswersArray = [];
        examStarted = true;

        alert(`Best of luck, ${storedName}`);

        const guidelines = document.querySelector(".guidelines");
        if (guidelines) guidelines.style.display = "none";

        setExamVisibility(true);
        displayQuestion();
    };

    window.logout = function logout() {
        if (!confirm("Are you sure you want to log out?")) {
            return;
        }

        clearInterval(timerInterval);
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("loggedInEmail");
        localStorage.removeItem("loggedInUser");
        window.location.replace("login.html");
    };
}