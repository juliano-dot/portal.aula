const schedule = [
  { day: 'Seg', task: 'HTML semântico', meta: '08:30 - 09:20' },
  { day: 'Ter', task: 'JavaScript dinâmico', meta: '14:00 - 15:00' },
  { day: 'Qua', task: 'CSS refinado', meta: '19:00 - 19:45' },
  { day: 'Qui', task: 'API e fetch', meta: '17:30 - 18:30' },
  { day: 'Sex', task: 'Refatoração do projeto', meta: '20:00 - 20:30' }
];

const list = document.getElementById('scheduleList');

if (list) {
  list.innerHTML = schedule
    .map(
      (item) => `
        <li>
          <span class="day">${item.day}</span>
          <span class="task">${item.task}</span>
          <span class="meta">${item.meta}</span>
        </li>
      `
    )
    .join('');
}

const ring = document.querySelector('.ring-chart');
if (ring) {
  const progress = ring.dataset.progress || '80';
  ring.style.setProperty('--progress', progress);
}

const showToast = (message) => {
  let toast = document.querySelector('.toast');

  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toast.classList.remove('show');
  }, 1800);
};

const scrollToSection = (targetId) => {
  const section = document.getElementById(targetId);
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

document.querySelectorAll('[data-action]').forEach((button) => {
  button.addEventListener('click', () => {
    const action = button.dataset.action;

    if (action === 'scroll') {
      scrollToSection(button.dataset.target);
      return;
    }

    if (action === 'sprint') {
      const hero = document.querySelector('.hero-panel');
      const machine = document.querySelector('.machine-illustration');
      if (hero) {
        hero.style.transform = 'scale(1.02)';
        hero.style.transition = 'transform 0.25s ease';
        window.setTimeout(() => {
          hero.style.transform = 'scale(1)';
        }, 220);
      }

      if (machine) {
        machine.classList.add('pulse');
        window.setTimeout(() => machine.classList.remove('pulse'), 500);
      }

      showToast('Sprint atualizado!');
    }
  });
});
