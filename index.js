const increment = document.getElementById("increment")
const number = document.getElementById("number")
const decrement = document.getElementById("decrement")

let timer = 0;
function addTimer(){
    timer++;
    number.innerHTML = timer 
}
  
increment.addEventListener("click",addTimer)

function addTim(){
    if(timer>0){
        timer--;
        number.innerHTML = timer
    }
}
    decrement.addEventListener("click",addTim)
