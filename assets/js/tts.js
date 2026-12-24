/* Shared dialogue audio player.
   Plays pre-generated neural-voice MP3s (see tools/generate_tts.py).
   Falls back to the browser's speech synthesis if the audio file is missing.

   Usage:
     <button class="tts-play" data-dialogue="slide8-undercooked-steak">Listen</button>
     <script src="assets/js/tts.js"></script>
*/
(function () {
  // Resolve the audio folder against the reader page URL so that slides which
  // declare a <base href="..."> (e.g. slide 1) still find the audio files.
  var BASE = (window.__TTS_BASE__ || '') + 'audio/dialogue/';

  function makePlayer(btn) {
    var id = btn.getAttribute('data-dialogue');
    var label = btn.querySelector('.tts-label') || btn;
    var original = label.textContent;
    var audio = null;
    var playing = false;

    function reset() {
      playing = false;
      btn.classList.remove('playing');
      label.textContent = original;
    }

    function stop() {
      if (audio) { audio.pause(); audio.currentTime = 0; }
      reset();
    }

    function speakFallback() {
      if (!('speechSynthesis' in window)) { reset(); return; }
      var text = btn.getAttribute('data-text') || '';
      if (!text) { reset(); return; }
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.95;
      u.onend = reset;
      u.onerror = reset;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    }

    btn.addEventListener('click', function () {
      if (playing) { stop(); return; }
      if (!audio) {
        audio = new Audio(BASE + id + '.mp3');
        audio.addEventListener('ended', reset);
        audio.addEventListener('error', function () {
          audio = null;
          speakFallback();
        });
      }
      playing = true;
      btn.classList.add('playing');
      label.textContent = 'Stop';
      var p = audio.play();
      if (p && p.catch) p.catch(function () { audio = null; speakFallback(); });
    });
  }

  function init() {
    var btns = document.querySelectorAll('.tts-play[data-dialogue]');
    Array.prototype.forEach.call(btns, makePlayer);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
