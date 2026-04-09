 //Parse the current input string to a JS number
    function parseInput() {
      if (currentInput === '') return null;
      if (isRomanMode) return fromRoman(currentInput);  // null if invalid
      const n = parseFloat(currentInput);
      return isNaN(n) ? null : n;
    }

    function compute(a, b, op) {
      switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/': return b === 0 ? null : a / b;
      }
    }

    function calculate() {
      if (storedValue === null || pendingOp === null) return;

      const rhs = parseInput();
      if (rhs === null) {
        showError(currentInput ? 'Invalid Roman numeral' : 'Enter a value first');
        return;
      }

      const raw = compute(storedValue, rhs, pendingOp);
      if (raw === null) {
        showError('Cannot divide by zero');
        clearAll();
        return;
      }

      const result = Math.round(raw * 1e10) / 1e10;

      if (isRomanMode && (!Number.isInteger(result) || result < 1 || result > 3999)) {
        const reason =
          result <= 0   ? 'Result must be ≥ I (Roman numerals have no zero or negatives)' :
          result > 3999 ? 'Result exceeds MMMCMXCIX (3999), the Roman numeral maximum' :
                          'Roman numerals cannot represent fractions — try whole numbers';
        showError(reason);
        document.getElementById('expression').innerHTML = '&nbsp;';
        document.getElementById('display').textContent  = String(result);
        storedValue  = result;
        currentInput = '';
        pendingOp    = null;
        justComputed = true;
        return;
      }

      document.getElementById('expression').innerHTML = '&nbsp;';
      document.getElementById('display').textContent  = formatNumber(result);
      storedValue  = result;
      currentInput = '';
      pendingOp    = null;
      justComputed = true;
    }


    //  Clear 

    function reset() {
      currentInput = '';
      storedValue  = null;
      pendingOp    = null;
      justComputed = false;
    }

    function clearAll() {
      reset();
      hideError();
      document.getElementById('expression').innerHTML = '&nbsp;';
      document.getElementById('display').textContent  = '0';
    }

    function clearEntry() {
      currentInput = '';
      justComputed = false;
      updateDisplay();
    }