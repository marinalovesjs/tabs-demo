const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Восстанавливаем активный таб из localStorage (бонус)
const saved = localStorage.getItem('activeTab') || '1';
activateTab(saved);

tabButtons.forEach(button => {
  button.addEventListener('click', () => {
    const tabNumber = button.dataset.tab;
    activateTab(tabNumber);
    localStorage.setItem('activeTab', tabNumber);
  });

  // Доступность: клавишами ← → переключаемся между табами
  button.addEventListener('keydown', (e) => {
    const currentIndex = [...tabButtons].indexOf(button);
    if (e.key === 'ArrowRight') {
      const next = tabButtons[(currentIndex + 1) % tabButtons.length];
      next.focus(); next.click();
    } else if (e.key === 'ArrowLeft') {
      const prev = tabButtons[(currentIndex - 1 + tabButtons.length) % tabButtons.length];
      prev.focus(); prev.click();
    }
  });
});

function activateTab(tabNumber) {
  // Кнопки
  tabButtons.forEach(btn => {
    const isActive = btn.dataset.tab === tabNumber;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    btn.tabIndex = isActive ? 0 : -1;
  });

  // Контент
  tabContents.forEach(content => {
    const show = content.dataset.tab === tabNumber;
    content.classList.toggle('active', show);
  });
}
