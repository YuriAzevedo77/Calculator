const result = document.getElementById('result');
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (button.textContent == '=') {
            result.value = eval(result.value);
        } else if (button.textContent == 'C') {
            result.value = '';
        } else {
            result.value += button.textContent;
        }

    })
})