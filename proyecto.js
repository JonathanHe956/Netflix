// Espera a que todo el contenido del HTML se cargue antes de ejecutar el script.
document.addEventListener('DOMContentLoaded', function() {

    const resultado = document.getElementById("resultado"); // El elemento de la pantalla
    let currentInput = ""; // Almacena la cadena de la operación actual
    let isResultDisplayed = false; // Bandera para saber si se acaba de mostrar un resultado

    /**
     * Actualiza el contenido de la pantalla de la calculadora.
     * Muestra el 'currentInput' o '0' si está vacío.
     */
    function actualizarDisplay() {
        resultado.textContent = currentInput || "0";
    }

    /**
     * Limpia completamente la entrada actual y reinicia la bandera de resultado.
     * Corresponde a la funcionalidad del botón 'C'.
     */
    function limpiar() {
        currentInput = "";
        isResultDisplayed = false;
        actualizarDisplay();
    }

    /**
     * Elimina el último carácter de la entrada actual.
     * Corresponde a la funcionalidad del botón de retroceso.
     */
    function eliminarUltimo() {
        currentInput = currentInput.slice(0, -1);
        isResultDisplayed = false;
        actualizarDisplay();
    }

    /**
     * Evalúa la expresión en 'currentInput' y muestra el resultado.
     * Maneja errores de sintaxis y matemáticos (como división por cero).
     */
    function calcular() {
        const lastChar = currentInput.slice(-1);
        // Evita calcular si la entrada está vacía o termina en un operador.
        if (currentInput === "" || "+−×÷".includes(lastChar)) {
            return;
        }
        try {
            // Reemplaza los símbolos visuales por operadores evaluables por JS.
            let expression = currentInput
                .replace(/×/g, "*")
                .replace(/÷/g, "/")
                .replace(/−/g, "-");
            
            // Evalúa la expresión matemática.
            let result = eval(expression);
            
            // Manejo de errores: división por cero (Infinity) o resultados no numéricos.
            if (!isFinite(result)) {
                resultado.textContent = "Error";
                currentInput = "";
                isResultDisplayed = true;
                return;
            }

            currentInput = result.toString();
            isResultDisplayed = true; // Indica que se está mostrando un resultado.
            actualizarDisplay();
        } catch (e) {
            // Captura errores de sintaxis en la expresión.
            resultado.textContent = "Error";
            currentInput = "";
            isResultDisplayed = true;
        }
    }

    // --- Botones numéricos (0-9) ---
    document.querySelectorAll(".btn-number").forEach((btn) => {
        btn.addEventListener("click", () => {
            // Si se acaba de hacer un cálculo, el siguiente número inicia una nueva operación.
            if (isResultDisplayed) {
                currentInput = "";
                isResultDisplayed = false;
            }
            currentInput += btn.textContent;
            actualizarDisplay();
        });
    });

    // --- Botones de operadores (+, −, ×, ÷) ---
    document.querySelectorAll(".btn-operator:not(#btnIgual)").forEach((btn) => {
        btn.addEventListener("click", () => {
            const lastChar = currentInput.slice(-1);
            // Si el último caracter es un operador, lo reemplaza por el nuevo.
            if ("+−×÷".includes(lastChar)) {
                currentInput = currentInput.slice(0, -1) + btn.textContent;
            } else if (currentInput !== "") {
                currentInput += btn.textContent;
            }
            isResultDisplayed = false;
            actualizarDisplay();
        });
    });

    // --- Botones de control (C, CE, =, Eliminar, .) ---
    document.getElementById("btnC").addEventListener("click", limpiar);
    document.getElementById("btnCE").addEventListener("click", limpiar); // CE ahora funciona como C.
    document.getElementById("btnEliminar").addEventListener("click", eliminarUltimo);
    document.getElementById("btnIgual").addEventListener("click", calcular);
    document.getElementById("btnPunto").addEventListener("click", () => {
        if (isResultDisplayed) {
            currentInput = "0";
            isResultDisplayed = false;
        }
        if (!currentInput.includes(".")) {
            currentInput += ".";
            actualizarDisplay();
        }
    });

    // --- Botones de funciones especiales (raíz, potencia, etc.) ---
    
    // Función genérica para operaciones que actúan sobre un solo número.
    function handleSingleOperandFunction(func) {
        if (currentInput && !isNaN(currentInput)) {
            let value = parseFloat(currentInput);
            currentInput = func(value).toString();
            isResultDisplayed = true;
            actualizarDisplay();
        }
    }

    // Botón de cambio de signo (+/-)
    document.getElementById("btnMasmenos").addEventListener("click", () => {
        handleSingleOperandFunction(val => val * -1);
    });

    // Botón de porcentaje (%)
    document.getElementById("btnPorcentaje").addEventListener("click", () => {
        const operators = /[+\−×÷]/g;
        const matches = currentInput.match(operators);

        // Si no hay operadores, no se puede calcular un porcentaje de una operación.
        if (!matches) {
            currentInput = "0";
            isResultDisplayed = true;
            actualizarDisplay();
            return;
        }

        const lastOperatorIndex = currentInput.lastIndexOf(matches[matches.length - 1]);
        const expressionBase = currentInput.substring(0, lastOperatorIndex);
        const lastNumberStr = currentInput.substring(lastOperatorIndex + 1);
        const lastOperator = currentInput[lastOperatorIndex];
        
        // Si no hay un número después del último operador, no hacer nada.
        if (lastNumberStr === "" || isNaN(lastNumberStr)) return;

        let baseValue;
        try {
            // Reemplaza símbolos para evaluar la base de la expresión.
            let evaluableBase = expressionBase
                .replace(/×/g, "*")
                .replace(/÷/g, "/")
                .replace(/−/g, "-");
            baseValue = eval(evaluableBase);
        } catch {
            // Si la base no es una expresión válida (ej. "50+"), toma el número.
            baseValue = parseFloat(expressionBase);
        }

        const lastNumber = parseFloat(lastNumberStr);
        const percentValue = (baseValue * lastNumber) / 100;
        
        currentInput = expressionBase + lastOperator + percentValue;
        actualizarDisplay();
    });

    // Botón de inverso (1/x)
    document.getElementById("btn1sobreX").addEventListener("click", () => {
        if (currentInput && parseFloat(currentInput) !== 0) {
            handleSingleOperandFunction(val => 1 / val);
        } else {
            resultado.textContent = "Error";
            currentInput = "";
            isResultDisplayed = true;
        }
    });

    // Botón de potencia al cuadrado (x²)
    document.getElementById("btnElevado2").addEventListener("click", () => {
        handleSingleOperandFunction(val => Math.pow(val, 2));
    });

    // Botón de raíz cuadrada (²√x)
    document.getElementById("btnRaiz2").addEventListener("click", () => {
        if (currentInput && parseFloat(currentInput) >= 0) {
            handleSingleOperandFunction(val => Math.sqrt(val));
        } else {
            resultado.textContent = "Error";
            currentInput = "";
            isResultDisplayed = true;
        }
    });

    // --- Soporte para teclado ---
    document.addEventListener('keydown', function(event) {
        const key = event.key;
        if (key >= '0' && key <= '9') {
            // Números
            if (isResultDisplayed) {
                currentInput = "";
                isResultDisplayed = false;
            }
            currentInput += key;
            actualizarDisplay();
        } else if (key === '+') {
            // Suma
            const lastChar = currentInput.slice(-1);
            if ("+−×÷".includes(lastChar)) {
                currentInput = currentInput.slice(0, -1) + '+';
            } else if (currentInput !== "") {
                currentInput += '+';
            }
            isResultDisplayed = false;
            actualizarDisplay();
        } else if (key === '-') {
            // Resta
            const lastChar = currentInput.slice(-1);
            if ("+−×÷".includes(lastChar)) {
                currentInput = currentInput.slice(0, -1) + '−';
            } else if (currentInput !== "") {
                currentInput += '−';
            }
            isResultDisplayed = false;
            actualizarDisplay();
        } else if (key === '*') {
            // Multiplicación
            const lastChar = currentInput.slice(-1);
            if ("+−×÷".includes(lastChar)) {
                currentInput = currentInput.slice(0, -1) + '×';
            } else if (currentInput !== "") {
                currentInput += '×';
            }
            isResultDisplayed = false;
            actualizarDisplay();
        } else if (key === '/') {
            // División
            const lastChar = currentInput.slice(-1);
            if ("+−×÷".includes(lastChar)) {
                currentInput = currentInput.slice(0, -1) + '÷';
            } else if (currentInput !== "") {
                currentInput += '÷';
            }
            isResultDisplayed = false;
            actualizarDisplay();
        } else if (key === 'Enter' || key === '=') {
            // Calcular
            calcular();
        } else if (key === 'Backspace') {
            // Eliminar último
            eliminarUltimo();
        } else if (key === 'Escape') {
            // Limpiar
            limpiar();
        } else if (key === '.') {
            // Punto decimal
            if (isResultDisplayed) {
                currentInput = "0";
                isResultDisplayed = false;
            }
            if (!currentInput.includes(".")) {
                currentInput += ".";
                actualizarDisplay();
            }
        }
        // Prevenir acciones por defecto para teclas manejadas
        if (['0','1','2','3','4','5','6','7','8','9','+','-','*','/','Enter','=','Backspace','Escape','.'].includes(key)) {
            event.preventDefault();
        }
    });
});
