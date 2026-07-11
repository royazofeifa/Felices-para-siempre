(() => {
  const root = document.documentElement;
  const contrastButton = document.querySelector('#contrast');
  const min = 0.9;
  const max = 1.35;
  const step = 0.1;
  let scale = Number(localStorage.getItem('programa-font-scale')) || 1;

  const applyScale = () => {
    scale = Math.min(max, Math.max(min, Number(scale.toFixed(2))));
    root.style.setProperty('--font-scale', scale);
    localStorage.setItem('programa-font-scale', scale);
  };

  document.querySelector('#larger').addEventListener('click', () => {
    scale += step;
    applyScale();
  });

  document.querySelector('#smaller').addEventListener('click', () => {
    scale -= step;
    applyScale();
  });

  const savedContrast = localStorage.getItem('programa-high-contrast') === 'true';
  document.body.classList.toggle('high-contrast', savedContrast);
  contrastButton.setAttribute('aria-pressed', String(savedContrast));

  contrastButton.addEventListener('click', () => {
    const enabled = document.body.classList.toggle('high-contrast');
    contrastButton.setAttribute('aria-pressed', String(enabled));
    localStorage.setItem('programa-high-contrast', String(enabled));
  });

  applyScale();
})();
