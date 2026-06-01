var operations = ['+', '-', '*'];
var correctAnswer = 0;
var score = 0;
 
function generateQuestion(){
    var num1 = Math.floor(Math.random() * 11);
    var num2 = Math.floor(Math.random() * 11);
    var operation = operations[Math.floor(Math.random() * 3)];
 
    document.getElementById('question').textContent = num1 + ' ' + operation + ' ' + num2;
 
    if(operation == '+'){
        correctAnswer = num1 + num2;
    }else if(operation == '-'){
        correctAnswer = num1 - num2;
    }else if (operation == '*'){
        correctAnswer = num1 * num2;
    }
}
 
function checkAnswer(){
    var userAnswer = Number(document.getElementById('answer').value);
    var savedAnswer = correctAnswer;
    var message = document.getElementById('message');
 
    generateQuestion();
    document.getElementById('answer').value = '';
 
    if(userAnswer == savedAnswer){
        score++;
        document.getElementById('score').textContent = score;
        message.textContent = 'Correct!';
        message.style.color = 'green';
    }else{
        message.textContent = 'Wrong! Correct answer is ' + savedAnswer + '.';
        message.style.color = 'red';
    }
 
    if(score == 5){
        document.getElementById('div-questions').style.display = 'none';
        document.getElementById('div-success').style.display = 'block';
    }
}
 
function playAgain(){
    score = 0;
    document.getElementById('score').textContent = 0;
    document.getElementById('message').textContent = '';
    document.getElementById('answer').value = '';
    document.getElementById('div-success').style.display = 'none';
    document.getElementById('div-questions').style.display = 'block';
    generateQuestion();
}
 
generateQuestion();