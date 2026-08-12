const display = document.getElementById("cal");

function appenValue(value) {
    if(display.value == "Error"){
        display.value = "";
    } else{
        display.value += value;
    }
 }

function deleteValue() {
    if(display.value == "Error"){
        display.value = "";
    } else{
        display.value = display.value.slice(0,-1);
    }
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try{
        display.value = eval(display.value);
    } catch (error){
        display.value = "Error";
    }
}

