/* "Your company AI, made visible." The film never starts by itself. This adds one clear button
   that starts it with sound; the browser's own controls (mute, full screen) stay as they are. */
(function () {
  var film = document.querySelector('[data-vis-film]'), btn = document.querySelector('[data-vis-play]');
  if (!film || !btn) return;
  btn.hidden = false;
  var label = function () { btn.textContent = (film.paused || film.ended) ? 'Play with sound' : 'Pause'; };
  btn.addEventListener('click', function () {
    if (film.paused || film.ended) {
      film.muted = false;
      if (film.volume === 0) film.volume = 1;
      var started = film.play();
      if (started && started.catch) started.catch(function () {});
    } else {
      film.pause();
    }
  });
  ['play', 'pause', 'ended'].forEach(function (name) { film.addEventListener(name, label); });
  label();
})();
