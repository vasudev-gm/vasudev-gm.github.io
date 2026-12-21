(function () {
  function initializeAccessibility() {
    document.querySelectorAll('[role="button"]').forEach(function (control) {
      if (!control.hasAttribute('tabindex')) control.setAttribute('tabindex', '0');
      control.addEventListener('keydown', function (event) {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        control.click();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeAccessibility);
  } else {
    initializeAccessibility();
  }
})();
