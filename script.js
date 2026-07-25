let display = document.getElementById("display");
function add(value){
    display.value +=value;
}

function clearDisplay(){
    display.value ="";
}

function calculate(){
    display.value = 
eval(display.value);    
}

function backspace(){
    display.value =
    display.value.slice(0,-1);
}