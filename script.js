let display = document.querySelector('.display');

function appendValue(text) {

    if (
        display.innerText === '0' ||
        display.innerText === 'Error' ||
        display.innerText === 'Infinity'
    ) {
        display.innerText = text;
        return;
    }

    display.innerText += text;
}


function clearDisplay() {
    display.innerText = '0';
}


function calculate() {
    try {

        let exp = display.innerText;
        
        exp = exp.replace(/%/g, '/100');

        display.innerText = eval(exp);

    } catch (error) {
        display.innerText = 'Error';
    }
}


function deleteLast() {

    if (
        display.innerText.length === 1 ||
        display.innerText === 'Error' ||
        display.innerText === 'Infinity'
    ) {
        display.innerText = '0';
        return;
    }

    display.innerText = display.innerText.slice(0, -1);
}