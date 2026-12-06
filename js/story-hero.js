(function () {
  var hero = document.querySelector('.story-hero');
  if (!hero) return;
  var video = hero.querySelector('.story-hero-media');
  var btn = hero.querySelector('.story-toggle');
  var text = hero.querySelector('.story-toggle-text');
  if (!video || !btn || !text) return;

  function setPaused(paused) {
    hero.setAttribute('data-paused', String(paused));
    text.textContent = paused ? 'Play animation' : 'Pause animation';
    if (paused) {
      video.pause();
    } else {
      var p = video.play();
      if (p && p.catch) p.catch(function () {
        hero.setAttribute('data-paused', 'true');
        text.textContent = 'Play animation';
      });
    }
  }

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setPaused(!!reduce);

  btn.hidden = false;
  btn.addEventListener('click', function () {
    setPaused(hero.getAttribute('data-paused') !== 'true');
  });
})();
