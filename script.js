/* =========================================================
   CALCULADORA PRO
   - Avaliação segura das contas (sem eval)
   - Histórico salvo no navegador (localStorage)
   - Tema claro/escuro e papel de parede salvos
   - Suporte completo a teclado
   ========================================================= */

const expressionEl = document.getElementById("expression");
const displayEl = document.getElementById("display");
const previewEl = document.getElementById("preview");
const historyList = document.getElementById("historyList");
const historyEmpty = document.getElementById("historyEmpty");
const toastEl = document.getElementById("toast");

const OPERATORS = ["+", "-", "*", "/"];
// focus = ponto da imagem que deve ficar visível quando ela é cortada
const WALLPAPERS = [
    { src: "images/nezuko3.jpg", focus: "38% 40%" },
    { src: "images/nezuko.jpg", focus: "60% 40%" },
    { src: "images/nezuko2.jpg", focus: "30% 85%" },
    { src: "images/tanjironezuko.jpg", focus: "40% 30%" },
    { src: "images/tomioka.jpg", focus: "65% 45%" }
];
const MAX_HISTORY = 20;
const MAX_LENGTH = 40;

const storage = {
    get(key, fallback) {
        try {
            const value = localStorage.getItem(key);
            return value === null ? fallback : JSON.parse(value);
        } catch {
            return fallback;
        }
    },
    set(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            /* modo privado ou armazenamento cheio: segue sem salvar */
        }
    }
};

const state = {
    expression: "",
    justEvaluated: false,
    history: storage.get("calc-history", []),
    wallpaper: storage.get("calc-wallpaper", 0),
    theme: storage.get("calc-theme", "dark")
};

/* ---------------------------------------------------------
   AVALIAÇÃO SEGURA (parser descendente recursivo)
   --------------------------------------------------------- */

function tokenize(expr) {
    const tokens = [];
    let i = 0;

    while (i < expr.length) {
        const char = expr[i];

        if (/[0-9.]/.test(char)) {
            let number = "";
            while (i < expr.length && /[0-9.]/.test(expr[i])) {
                number += expr[i++];
            }
            if ((number.match(/\./g) || []).length > 1) {
                throw new Error("Número inválido");
            }
            tokens.push({ type: "num", value: parseFloat(number === "." ? "0" : number) });
            continue;
        }

        if (OPERATORS.includes(char)) {
            tokens.push({ type: "op", value: char });
            i++;
            continue;
        }

        throw new Error("Caractere inválido");
    }

    return tokens;
}

function evaluate(expr) {
    const tokens = tokenize(expr);
    let pos = 0;

    const peek = () => tokens[pos];

    // fator: número com sinal opcional (ex.: -5, 3 * -2)
    function factor() {
        const token = tokens[pos++];
        if (!token) throw new Error("Conta incompleta");

        if (token.type === "op" && (token.value === "-" || token.value === "+")) {
            const value = factor();
            return token.value === "-" ? -value : value;
        }
        if (token.type === "num") return token.value;

        throw new Error("Conta inválida");
    }

    function term() {
        let value = factor();
        while (peek() && (peek().value === "*" || peek().value === "/")) {
            const op = tokens[pos++].value;
            const right = factor();
            if (op === "/" && right === 0) throw new Error("Não é possível dividir por zero");
            value = op === "*" ? value * right : value / right;
        }
        return value;
    }

    function sum() {
        let value = term();
        while (peek() && (peek().value === "+" || peek().value === "-")) {
            const op = tokens[pos++].value;
            const right = term();
            value = op === "+" ? value + right : value - right;
        }
        return value;
    }

    const result = sum();
    if (pos !== tokens.length) throw new Error("Conta inválida");
    if (!Number.isFinite(result)) throw new Error("Resultado muito grande");

    // corrige imprecisões de ponto flutuante (0.1 + 0.2 = 0.3)
    return parseFloat(result.toPrecision(12));
}

/* ---------------------------------------------------------
   FORMATAÇÃO (padrão brasileiro: vírgula decimal)
   --------------------------------------------------------- */

function formatNumber(value) {
    if (Math.abs(value) >= 1e15 || (value !== 0 && Math.abs(value) < 1e-9)) {
        return value.toExponential(6).replace(".", ",");
    }
    return value.toLocaleString("pt-BR", { maximumFractionDigits: 10 });
}

function prettyExpression(expr) {
    return expr
        .replace(/\*/g, " × ")
        .replace(/\//g, " ÷ ")
        .replace(/(\d|\.)\+/g, "$1 + ")
        .replace(/(\d|\.)-/g, "$1 − ")
        .replace(/-/g, "−")
        .replace(/\./g, ",")
        .replace(/\s+/g, " ")
        .trim();
}

/* ---------------------------------------------------------
   ENTRADA
   --------------------------------------------------------- */

function lastNumber(expr) {
    const match = expr.match(/(\d*\.?\d*)$/);
    return match ? match[1] : "";
}

function lastChar() {
    return state.expression.slice(-1);
}

function inputDigit(digit) {
    if (state.justEvaluated) {
        state.expression = "";
        state.justEvaluated = false;
    }
    if (state.expression.length >= MAX_LENGTH) return showToast("Limite de dígitos atingido");

    const current = lastNumber(state.expression);
    if (current === "0") {
        state.expression = state.expression.slice(0, -1) + digit;
    } else {
        state.expression += digit;
    }
}

function inputDecimal() {
    if (state.justEvaluated) {
        state.expression = "";
        state.justEvaluated = false;
    }
    const current = lastNumber(state.expression);
    if (current.includes(".")) return;
    state.expression += current === "" ? "0." : ".";
}

function inputOperator(op) {
    state.justEvaluated = false;
    const last = lastChar();

    if (state.expression === "" || state.expression === "-") {
        // só permite começar com sinal negativo
        state.expression = op === "-" ? "-" : "";
        return;
    }

    if (OPERATORS.includes(last)) {
        const beforeLast = state.expression.slice(-2, -1);
        // permite "5 × −3", mas troca o operador nos outros casos
        if (op === "-" && (last === "*" || last === "/")) {
            state.expression += op;
        } else if (OPERATORS.includes(beforeLast)) {
            state.expression = state.expression.slice(0, -2) + op;
        } else {
            state.expression = state.expression.slice(0, -1) + op;
        }
        return;
    }

    if (last === ".") state.expression = state.expression.slice(0, -1);
    state.expression += op;
}

function backspace() {
    if (state.justEvaluated) {
        state.justEvaluated = false;
        return;
    }
    state.expression = state.expression.slice(0, -1);
}

function clearAll() {
    state.expression = "";
    state.justEvaluated = false;
}

function percent() {
    const current = lastNumber(state.expression);
    if (!current || current === ".") return;
    const value = parseFloat((parseFloat(current) / 100).toPrecision(12));
    state.expression = state.expression.slice(0, -current.length) + String(value);
    state.justEvaluated = false;
}

function squareRoot() {
    if (!state.expression) return;
    try {
        const value = evaluate(state.expression);
        if (value < 0) throw new Error("Raiz de número negativo");
        const result = parseFloat(Math.sqrt(value).toPrecision(12));
        addHistory(`√(${state.expression})`, result);
        state.expression = String(result);
        state.justEvaluated = true;
    } catch (error) {
        showError(error.message);
    }
}

function equals() {
    if (!state.expression || state.justEvaluated) return;
    try {
        const result = evaluate(state.expression);
        addHistory(state.expression, result);
        state.expression = String(result);
        state.justEvaluated = true;
    } catch (error) {
        showError(error.message);
    }
}

/* ---------------------------------------------------------
   TELA
   --------------------------------------------------------- */

function render() {
    const expr = state.expression;

    if (state.justEvaluated) {
        const lastItem = state.history[0];
        expressionEl.textContent = lastItem ? prettyExpression(lastItem.expression) + " =" : "";
        displayEl.textContent = formatNumber(parseFloat(expr));
        previewEl.textContent = "";
    } else {
        expressionEl.textContent = "";
        displayEl.textContent = expr ? prettyExpression(expr) : "0";

        // prévia do resultado enquanto digita
        let preview = "";
        if (expr && /[+\-*/]/.test(expr.slice(1))) {
            try {
                preview = "= " + formatNumber(evaluate(expr));
            } catch {
                preview = "";
            }
        }
        previewEl.textContent = preview;
    }

    // diminui a fonte quando a conta fica grande
    const length = displayEl.textContent.length;
    displayEl.classList.toggle("shrink", length > 12);
    displayEl.classList.toggle("shrink-more", length > 20);
    displayEl.classList.remove("error");
}

function showError(message) {
    displayEl.textContent = message;
    displayEl.classList.add("error");
    displayEl.classList.remove("shrink", "shrink-more");
    previewEl.textContent = "";
    displayEl.parentElement.classList.remove("shake");
    void displayEl.offsetWidth; // reinicia a animação
    displayEl.parentElement.classList.add("shake");
    state.expression = "";
    state.justEvaluated = false;
}

let toastTimer;
function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 1800);
}

/* ---------------------------------------------------------
   HISTÓRICO
   --------------------------------------------------------- */

function addHistory(expression, result) {
    state.history.unshift({ expression, result });
    state.history = state.history.slice(0, MAX_HISTORY);
    storage.set("calc-history", state.history);
    renderHistory();
}

function renderHistory() {
    historyList.innerHTML = "";

    state.history.forEach(({ expression, result }) => {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.type = "button";
        button.className = "history-item";
        button.title = "Usar este resultado";

        const exprSpan = document.createElement("span");
        exprSpan.className = "history-expr";
        exprSpan.textContent = prettyExpression(expression) + " =";

        const resultSpan = document.createElement("span");
        resultSpan.className = "history-result";
        resultSpan.textContent = formatNumber(result);

        button.append(exprSpan, resultSpan);
        button.addEventListener("click", () => {
            state.expression = String(result);
            state.justEvaluated = true;
            render();
            displayEl.textContent = formatNumber(result);
            expressionEl.textContent = prettyExpression(expression) + " =";
        });

        li.appendChild(button);
        historyList.appendChild(li);
    });

    historyEmpty.hidden = state.history.length > 0;
}

document.getElementById("clearHistory").addEventListener("click", () => {
    state.history = [];
    storage.set("calc-history", state.history);
    renderHistory();
    showToast("Histórico apagado");
});

/* ---------------------------------------------------------
   TEMA E PAPEL DE PAREDE
   --------------------------------------------------------- */

const themeBtn = document.getElementById("themeBtn");

function applyTheme() {
    document.body.classList.toggle("light", state.theme === "light");
    themeBtn.textContent = state.theme === "light" ? "☀️" : "🌙";
}

themeBtn.addEventListener("click", () => {
    state.theme = state.theme === "light" ? "dark" : "light";
    storage.set("calc-theme", state.theme);
    applyTheme();
});

const artEl = document.getElementById("art");
const artImg = document.getElementById("artImg");

function applyWallpaper() {
    const index = ((state.wallpaper % WALLPAPERS.length) + WALLPAPERS.length) % WALLPAPERS.length;
    const { src, focus } = WALLPAPERS[index];
    const root = document.documentElement.style;

    // pré-carrega a imagem para a troca não piscar
    const preload = new Image();
    preload.onload = () => {
        root.setProperty("--wallpaper", `url("${src}")`);
        root.setProperty("--focus", focus);
        artImg.src = src;
        artEl.classList.toggle("landscape", preload.naturalWidth > preload.naturalHeight);
        artEl.classList.remove("swapping");
    };
    artEl.classList.add("swapping");
    preload.src = src;
}

document.getElementById("wallpaperBtn").addEventListener("click", () => {
    state.wallpaper = (state.wallpaper + 1) % WALLPAPERS.length;
    storage.set("calc-wallpaper", state.wallpaper);
    applyWallpaper();
    showToast(`Papel de parede ${state.wallpaper + 1} de ${WALLPAPERS.length}`);
});

/* ---------------------------------------------------------
   EVENTOS: CLIQUE E TECLADO
   --------------------------------------------------------- */

const actions = {
    clear: clearAll,
    backspace,
    percent,
    sqrt: squareRoot,
    equals
};

function handleInput(value) {
    if (/^\d$/.test(value)) inputDigit(value);
    else if (value === ".") inputDecimal();
    else if (OPERATORS.includes(value)) inputOperator(value);
}

document.querySelector(".buttons").addEventListener("click", (event) => {
    const key = event.target.closest(".key");
    if (!key) return;

    if (key.dataset.action) {
        actions[key.dataset.action]();
        if (displayEl.classList.contains("error")) return;
    } else {
        handleInput(key.dataset.value);
    }
    render();
});

const keyMap = {
    Enter: "equals",
    "=": "equals",
    Escape: "clear",
    Delete: "clear",
    Backspace: "backspace",
    "%": "percent"
};

function flashKey(selector) {
    const button = document.querySelector(selector);
    if (!button) return;
    button.classList.add("pressed");
    setTimeout(() => button.classList.remove("pressed"), 120);
}

document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    let key = event.key;
    if (key === ",") key = ".";
    if (key === "x" || key === "X") key = "*";

    if (keyMap[key]) {
        event.preventDefault();
        actions[keyMap[key]]();
        flashKey(`[data-action="${keyMap[key]}"]`);
        if (!displayEl.classList.contains("error")) render();
        return;
    }

    if (/^\d$/.test(key) || key === "." || OPERATORS.includes(key)) {
        event.preventDefault();
        handleInput(key);
        flashKey(`[data-value="${CSS.escape(key)}"]`);
        render();
    }
});

/* ---------------------------------------------------------
   INÍCIO
   --------------------------------------------------------- */

applyTheme();
applyWallpaper();
renderHistory();
render();
