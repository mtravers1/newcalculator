 
    function formatNumber(n) {
      if (isRomanMode && Number.isInteger(n) && n >= 1 && n <= 3999) return toRoman(n);
      return String(n);
    }

    function updateDisplay() {
      const exprEl = document.getElementById('expression');
      const dispEl = document.getElementById('display');
      hideError();

      if (storedValue !== null && pendingOp !== null) {
        const sym = {'+':'+', '-':'−', '*':'×', '/':'÷'}[pendingOp];
        exprEl.textContent = `${formatNumber(storedValue)} ${sym}`;
      } else {
        exprEl.innerHTML = '&nbsp;';
      }

      if (currentInput !== '')      dispEl.textContent = currentInput;
      else if (storedValue !== null) dispEl.textContent = formatNumber(storedValue);
      else                           dispEl.textContent = '0';
    }

    function showError(msg) {
      const el = document.getElementById('errorMsg');
      el.textContent = msg;
      el.classList.remove('hidden');
    }

    function hideError() {
      document.getElementById('errorMsg').classList.add('hidden');
    }

    clearAll();