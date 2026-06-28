
const counterValue = document.getElementById('counter');
const increaseButton = document.getElementById('increase');
const decreaseButton = document.getElementById('decrease');
const resetButton = document.getElementById('reset');

let counter = 0;

increaseButton.addEventListener('click', () => {
    counter++;
    counterValue.textContent = counter;
});

decreaseButton.addEventListener('click', () => {
    counter--;  
    counterValue.textContent = counter;
});

resetButton.addEventListener('click', () => {
    counter = 0;
    counterValue.textContent = counter;
}); 

