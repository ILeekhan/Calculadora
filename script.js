const display = document.getElementById("display");

const historyList = document.getElementById("historyList");

/* ADICIONAR */

function addNumber(value) {

    display.value += value;
}

/* LIMPAR */

function clearDisplay() {

    display.value = "";
}

/* CALCULAR */

function calculate() {

    try {

        const result = eval(display.value);

        addHistory(display.value + " = " + result);

        display.value = result;

    } catch {

        alert("Conta inválida");
    }
}

/* PORCENTAGEM */

function percentage() {

    display.value = display.value / 100;
}

/* RAIZ */

function sqrt() {

    display.value = Math.sqrt(display.value);
}

/* HISTÓRICO */

function addHistory(text) {

    const li = document.createElement("li");

    li.textContent = text;

    historyList.prepend(li);
}

/* DARK MODE */

function toggleTheme() {

    document.body.classList.toggle("light");
}

/* TECLADO */

document.addEventListener("keydown", function(event) {

    const key = event.key;

    if(!isNaN(key) || "+-*/.".includes(key)) {

        addNumber(key);
    }

    if(key === "Enter") {

        calculate();
    }

    if(key === "Backspace") {

        display.value = display.value.slice(0, -1);
    }
});