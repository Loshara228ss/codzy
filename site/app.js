document.querySelectorAll('.copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const id = btn.dataset.copy;
    let text = '';
    if (id === 'install-cmd' || id === 'prompt-cmd') {
      const el = document.getElementById(id);
      text = el.innerText.replace(/^\$\s?/gm, '');
    } else {
      text = (document.getElementById(id)?.textContent || '').trim();
    }
    try {
      await navigator.clipboard.writeText(text);
      const old = btn.textContent;
      btn.textContent = 'copied';
      btn.classList.add('done');
      setTimeout(() => { btn.textContent = old; btn.classList.remove('done'); }, 1400);
    } catch {}
  });
});
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'none';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.card, .section-head, .terminal, .hash-card').forEach((el) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(14px)';
  el.style.transition = 'opacity .45s ease, transform .45s ease';
  observer.observe(el);
});
