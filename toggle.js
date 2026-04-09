 function toggleMode() {
     const midTyped = parseInput();
      const valueToKeep = midTyped !== null ? midTyped : storedValue;

      isRomanMode = !isRomanMode;

      const btn          = document.getElementById('toggleBtn');
      const thumb        = document.getElementById('toggleThumb');
      const labelNum     = document.getElementById('labelNumerical');
      const labelRom     = document.getElementById('labelRoman');

      if (isRomanMode) {
        btn.classList.replace('bg-gray-300', 'bg-blue-400');
        thumb.style.transform = 'translateX(24px)';
        labelNum.className = 'text-sm font-medium text-gray-400';
        labelRom.className = 'text-sm font-medium text-blue-600';
        document.getElementById('arabicPad').classList.add('hidden');
        document.getElementById('romanPad').classList.remove('hidden');
      } else {
        btn.classList.replace('bg-blue-400', 'bg-gray-300');
        thumb.style.transform = 'translateX(0)';
        labelNum.className = 'text-sm font-medium text-blue-600';
        labelRom.className = 'text-sm font-medium text-gray-400';
        document.getElementById('arabicPad').classList.remove('hidden');
        document.getElementById('romanPad').classList.add('hidden');
      }


      currentInput = '';
      storedValue  = valueToKeep;
      justComputed = valueToKeep !== null; 
      updateDisplay();
    }
