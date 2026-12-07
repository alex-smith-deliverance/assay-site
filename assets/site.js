// The only script on the site: previous and next for the slides in the dark band. Without it the
// slides still scroll by hand.
document.querySelectorAll('.dark').forEach((band) => {
  const track = band.querySelector('.slides');
  if (!track) return;
  band.querySelectorAll('.round[data-dir]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const slide = track.querySelector('.slide');
      const step = slide ? slide.getBoundingClientRect().width + 24 : track.clientWidth * 0.8;
      track.scrollBy({ left: btn.dataset.dir === 'next' ? step : -step, behavior: 'smooth' });
    });
  });
});
