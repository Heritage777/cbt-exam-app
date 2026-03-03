let isLoggedIn = localStorage.getItem("isLoggedIn")
let savedPreview = localStorage.getItem(`userPreview_${localStorage.getItem("loggedInUser")}`);

if (isLoggedIn !== "true" && !savedPreview) {
    window.location.href = "login.html"
}
    window.addEventListener("load", function () {
    let currentUser = localStorage.getItem("loggedInUser")
    let savedPreview = localStorage.getItem(`userPreview_${currentUser}`)

    if (savedPreview) {
        clearInterval(timerInterval);

        document.querySelector('.guidelines').style.display = 'none'
        document.getElementById('questionDiv').style.display = 'none'

        output.style.display = 'block';
        output.innerHTML = savedPreview;
    }

});
    let number = document.getElementById('number')
    let option1 = document.getElementById('option1')
    let option2 = document.getElementById('option2')
    let option3 = document.getElementById('option3')
    let option4 = document.getElementById('option4')
    let questionDiv = document.getElementById('questionDiv')
    let questionToAnswer = document.getElementById('questionToAnswer')
    let numberButton = document.getElementById('numberButton')
    let buttons = document.getElementById('buttons')
    let result = document.getElementById('result')
    let output = document.getElementById('output')
    let previewBox = document.querySelector('.previewBox')
    let printButton = document.getElementById('printButton')
    let nameOfUser = document.getElementById('nameOfUser')
    let storedName = localStorage.getItem("loggedInUser");
    if (storedName) {
        nameOfUser.textContent = storedName;
    }
    output.style.display = 'none'
        let timerInterval

    let correctCount = 0
    let wrongCount = 0    
    
    const questionsArray = [
    {
    question: 'Which company developed JavaScript?',
    options: ['Microsoft', 'Netscape', 'Sun Microsystems', 'Oracle'],
    correctAnswerIndex: 1
},
{
    question: 'What does HTML stand for?',
    options: ['Hyper Text Markup Language', 'High Transfer Machine Language', 'Hyperlink Text Management Language', 'Home Tool Markup Language'],
    correctAnswerIndex: 0
},
{
    question: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctAnswerIndex: 1
},
{
    question: 'Which symbol is used for single-line comments in JavaScript?',
    options: ['<!-- -->', '#', '//', '/* */'],
    correctAnswerIndex: 2
},
{
    question: 'What will typeof null return in JavaScript?',
    options: ['null', 'undefined', 'object', 'number'],
    correctAnswerIndex: 2
},
{
    question: 'Which method converts JSON to a JavaScript object?',
    options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.toObject()'],
    correctAnswerIndex: 0
},
{
    question: 'Which continent is the largest by land area?',
    options: ['Africa', 'Europe', 'Asia', 'North America'],
    correctAnswerIndex: 2
},
{
    question: 'Which keyword declares a block-scoped variable in JavaScript?',
    options: ['var', 'let', 'const', 'both let and const'],
    correctAnswerIndex: 3
},
{
    question: 'What is the result of 2 + "2" in JavaScript?',
    options: ['4', '22', 'NaN', 'undefined'],
    correctAnswerIndex: 1
},
{
    question: 'Which array method adds an element to the end of an array?',
    options: ['push()', 'pop()', 'shift()', 'unshift()'],
    correctAnswerIndex: 0
},
{
    question: 'Who painted the Mona Lisa?',
    options: ['Pablo Picasso', 'Leonardo da Vinci', 'Vincent van Gogh', 'Michelangelo'],
    correctAnswerIndex: 1
},
{
    question: 'Which operator checks both value and type equality in JavaScript?',
    options: ['==', '=', '!=', '==='],
    correctAnswerIndex: 3
},
{
    question: 'What does DOM stand for?',
    options: ['Document Object Model', 'Data Object Management', 'Digital Ordinance Model', 'Desktop Oriented Mode'],
    correctAnswerIndex: 0
},
{
    question: 'Which function is used to delay execution in JavaScript?',
    options: ['setInterval()', 'delay()', 'setTimeout()', 'wait()'],
    correctAnswerIndex: 2
},
{
    question: 'What is the capital of Canada?',
    options: ['Toronto', 'Ottawa', 'Vancouver', 'Montreal'],
    correctAnswerIndex: 1
},
{
    question: 'Which JavaScript method removes the last element from an array?',
    options: ['shift()', 'pop()', 'slice()', 'splice()'],
    correctAnswerIndex: 1
},
{
    question: 'Which data type is NOT primitive in JavaScript?',
    options: ['string', 'number', 'boolean', 'object'],
    correctAnswerIndex: 3
},
{
    question: 'What is the output of Boolean(0) in JavaScript?',
    options: ['true', 'false', 'undefined', 'NaN'],
    correctAnswerIndex: 1
},
{
    question: 'Which company developed the React library?',
    options: ['Google', 'Microsoft', 'Facebook', 'Twitter'],
    correctAnswerIndex: 2
},
{
    question: 'Which method joins array elements into a string?',
    options: ['join()', 'concat()', 'combine()', 'merge()'],
    correctAnswerIndex: 0
}
    ]

    let index = 0
    function nextQuestion() {
       checkAnswer();
    
    let allButtons = document.querySelectorAll('.numberButton');
    if (allButtons[index]) {
        allButtons[index].style.backgroundColor = 'red';
        allButtons[index].style.color = 'white';
    }

    if (index < questionsArray.length - 1) {
        index++;
        displayQuestion();
    } else {
        clearInterval(timerInterval);
        if(confirm("You have reached the end. Submit your exam?")) {
            displayResult();
        }
    }
        }

    function displayQuestion() {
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
        `
        console.log(`You are on Question ${index + 1}`)
        startTimer()
    }
   
        displayQuestion()

    function startTimer() {
        clearInterval(timerInterval)
        let timeLeft = 15;
        let timer = document.getElementById('timer');
        timer.innerHTML = `${timeLeft} seconds left`;
        timerInterval = setInterval(() => {
        timeLeft--;
        timer.innerHTML = `${timeLeft} seconds left`;
        if (timeLeft <= 5) {
            timer.style.color = "red";      
        } else {
            timer.style.color = "yellow";
        }
        if (timeLeft === 0) {
        clearInterval(timerInterval);
        let allButtons = document.querySelectorAll('.numberButton');
        allButtons[index].style.backgroundColor = 'red';
       if (index < questionsArray.length -1) {
        nextQuestion();
    } else {
        checkAnswer()
        displayResult();
    }
        }

        }, 1000);
    }

       let buttonArray = questionsArray.forEach((questionObject, index)=>{
        buttons.innerHTML += `<button class="numberButton">${index + 1}</button>`

    }) 

        let pickedAnswersArray = []
    function checkAnswer() {
        let selectedAnswer = document.querySelector('input[name="answer"]:checked')
        if (!selectedAnswer) {
            pickedAnswersArray[index] = "void"
            console.log(pickedAnswersArray);

            console.log("Picked Answers:", pickedAnswersArray)
            wrongCount++
            console.log(`wrongCount: ${wrongCount}`)
            return
            }
        let userAnswer = +selectedAnswer.value
        let correctAnswer = questionsArray[index].correctAnswerIndex
        console.log(correctAnswer);


        
        let labelText = selectedAnswer.nextElementSibling.textContent;
        pickedAnswersArray.push(labelText);
        console.log(pickedAnswersArray);
        
        



        if (userAnswer === correctAnswer) {
        correctCount++
        console.log(`correctCount: ${correctCount}`);
        
        } else {
        wrongCount++
        console.log(`wrongCount: ${wrongCount}`);
        }
    }
    
    function displayResult() {

    output.innerHTML = `
    <span class="outputHeader1">Official Transcript</span> <button onclick="window.print()" class="printButton" id="printButton">Download as PDF</button><button onclick="logout()" class="logoutButton">logout</button>
    <p class="outputHeader2">Name: ${storedName}</p>
    <p class="outputHeader2">Correct Answers: ${correctCount}</p>
    <p class="outputHeader2">Total Questions: ${correctCount + wrongCount}</p>
    <p class="outputHeader2">Percentage Remark: ${(correctCount / (correctCount + wrongCount)) * 100}%</p><br>
    `
    ;

    for (let i = 0; i < questionsArray.length; i++) {
        let correctAnswer = questionsArray[i].options[questionsArray[i].correctAnswerIndex]
        let userAnswer = pickedAnswersArray[i] ?? "void"
        let color = userAnswer === correctAnswer ? "aqua" : "red"

        output.innerHTML += `

        <div class="previewBox">
            <h2 class="resultHeader">Question ${i + 1}</h2>
            <h3>${questionsArray[i].question}</h3>

            <div class="answerDiv">
                <input type="radio" disabled>
                <label>${questionsArray[i].options[0]}</label>
            </div>

            <div class="answerDiv">
                <input type="radio" disabled>
                <label>${questionsArray[i].options[1]}</label>
            </div>

            <div class="answerDiv">
                <input type="radio" disabled>
                <label>${questionsArray[i].options[2]}</label>
            </div>

            <div class="answerDiv">
                <input type="radio" disabled>
                <label>${questionsArray[i].options[3]}</label>
            </div>
            <p style="color: ${color}">You picked: ${userAnswer}</p>
            <p style="color: aqua">Correct Answer: ${correctAnswer}</p>
        </div><br>
        `;

    }
    localStorage.setItem(`userPreview_${storedName}`, output.innerHTML)
    output.style.display = 'block'
    }
    console.log(pickedAnswersArray);
    
    let examStarted = false
   function startTest() {
    localStorage.removeItem(`userPreview_${storedName}`);
    let acknowledgement = document.getElementById('acknowledgement');
    if (!acknowledgement.checked) {
        alert('Acknowledge the instructions')
        return;
    }
    alert(`Best of luck, ${storedName}`)
    document.querySelector('.guidelines').style.display = 'none'
    document.getElementById('questionDiv').style.display = 'block'
    examStarted = true;
    displayQuestion();
    startTimer();
}
function logout() {
    let confirmation = confirm(alert('Are you sure?'))
    if (confirmation) {
        window.location.href = 'login.html'
    }
}
    
    
