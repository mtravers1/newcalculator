
    function inputDigit(d) {
      if (justComputed) { reset(); }
      if (currentInput.length >= 12) return;
      currentInput += d;
      updateDisplay();
    }

    function inputDecimal() {
      if (justComputed) { currentInput = '0'; justComputed = false; }
      if (currentInput.includes('.')) return;
      currentInput = (currentInput || '0') + '.';
      updateDisplay();
    }

    function inputRoman(letter) {
      if (justComputed) { reset(); }
      if (currentInput.length >= 15) return;
      currentInput += letter;
      updateDisplay();
    }

    function backspace() {
      if (justComputed) return;
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    }

    function inputOperator(op) {
      hideError();
      justComputed = false;

      const parsed = parseInput();

      if (parsed === null && currentInput !== '') {
        showError('Invalid Roman numeral');
        return;
      }

      if (parsed !== null) {
        if (storedValue !== null && pendingOp !== null) {
          const chained = compute(storedValue, parsed, pendingOp);
          if (chained === null) { showError('Cannot divide by zero'); clearAll(); return; }
          storedValue = chained;
        } else {
          storedValue = parsed;
        }
        currentInput = '';
      }

      if (storedValue !== null) pendingOp = op;
      updateDisplay();
    }






    document.addEventListener('keydown', e => {
      const k = e.key;
      if (!isRomanMode) {
        if (k >= '0' && k <= '9')             inputDigit(k);
        else if (k === '.')                   inputDecimal();
        else if (k === '+')                   inputOperator('+');
        else if (k === '-')                   inputOperator('-');
        else if (k === '*')                   inputOperator('*');
        else if (k === '/') { e.preventDefault(); inputOperator('/'); }
        else if (k === 'Enter' || k === '=')  calculate();
        else if (k === 'Backspace')           backspace();
        else if (k === 'Escape')              clearAll();
        else if (k === 'Delete')              clearEntry();
      } else {
        const u = k.toUpperCase();
        if ('MDCLXVI'.includes(u) && u.length === 1) inputRoman(u);
        else if (k === '+')                   inputOperator('+');
        else if (k === '-')                   inputOperator('-');
        else if (k === '*')                   inputOperator('*');
        else if (k === '/') { e.preventDefault(); inputOperator('/'); }
        else if (k === 'Enter' || k === '=')  calculate();
        else if (k === 'Backspace')           backspace();
        else if (k === 'Escape')              clearAll();
      }
    });