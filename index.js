const rollBtn = document.getElementById("rollBtn");
const rollAns1 = document.getElementById("rollAns1");
const rollAns2 = document.getElementById("rollAns2");
const rollAns3 = document.getElementById("rollAns3");
const min = 1;
const max = 6;
let randomNum1;
let randomNum2;
let randomNum3;

rollBtn.onclick = function(){
    randomNum1 = Math.floor(Math.random() * max) + min;
    randomNum2 = Math.floor(Math.random() * max) + min;
    randomNum3 = Math.floor(Math.random() * max) + min;
    
    rollAns1.textContent = randomNum1;
    rollAns2.textContent = randomNum2;
    rollAns3.textContent = randomNum3;
    
    
    if (randomNum1 === 3 && randomNum2 === 1 && randomNum3 === 2) {
        window.alert(`You won!`);
    }
}