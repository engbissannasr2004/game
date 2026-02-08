// get elements into variables
let inputEle =document.getElementById('input');
let buttonEle =document.getElementById('btn');
let msgtEle =document.getElementById('msg');

// events
// add click event to button
buttonEle.onclick = function(){

// get value from  input
let inputValue = inputEle.value;

if(inputValue != ""){
// put input value into p
msgtEle.innerHTML = inputValue;

// empty input value
inputEle.value = "";
}

}