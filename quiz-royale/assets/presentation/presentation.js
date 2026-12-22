/* Enhancements only: store links, gallery and native video remain usable without JavaScript. */
(() => {
  const bar = document.querySelector('.sticky-download');
  const groups = [...document.querySelectorAll('.download-group')];
  if ('IntersectionObserver' in window && bar) {
    const visible = new Set(groups);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      bar.hidden = visible.size > 0;
    }, { threshold: 0.1 });
    groups.forEach(group => observer.observe(group));
  }
  const menu = document.querySelector('.mobile-menu');
  if (menu) {
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { menu.open = false; }));
    menu.addEventListener('keydown', event => {
      if (event.key === 'Escape') { menu.open = false; menu.querySelector('summary').focus(); }
    });
  }
  const video = document.querySelector('#trailer');
  const play = document.querySelector('.video-play');
  if (video && play) {
    play.hidden = false;
    play.addEventListener('click', async () => {
      try { await video.play(); play.hidden = true; video.focus(); }
      catch { play.hidden = true; video.controls = true; video.focus(); }
    });
    video.addEventListener('play', () => { play.hidden = true; });
    video.addEventListener('ended', () => { play.hidden = false; });
  }
})();
