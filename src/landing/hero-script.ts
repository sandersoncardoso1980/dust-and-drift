// @ts-nocheck
let started = false;
export function initHero() {
  if (started) return;
  started = true;
        var TOTAL = 120;
        var track = document.getElementById('heroTrack');
        var canvas = document.getElementById('heroCanvas');
        var ctx = canvas.getContext('2d');
        var progressBar = document.getElementById('heroProgress');
        var hint = document.getElementById('scrollHint');
        var phases = Array.prototype.slice.call(document.querySelectorAll('.hero-phase'));
        var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        var frames = new Array(TOTAL);
        var loadedCount = 0;
        var targetFrame = 0;
        var currentFrame = 0;
        var lastDrawn = -1;

        function frameSrc(i) {
          var n = i + 1;
          return '/hero-frames/frame-' + (n < 10 ? '00' : n < 100 ? '0' : '') + n + '.webp';
        }

        function sizeCanvas() {
          var dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.round(canvas.clientWidth * dpr);
          canvas.height = Math.round(canvas.clientHeight * dpr);
          lastDrawn = -1;
          draw();
        }

        function draw() {
          var idx = Math.round(currentFrame);
          if (idx === lastDrawn) return;
          var img = frames[idx];
          if (!img || !img.complete || !img.naturalWidth) {
            // fall back to nearest loaded frame
            for (var d = 1; d < TOTAL; d++) {
              if (frames[idx - d] && frames[idx - d].complete) { img = frames[idx - d]; break; }
              if (frames[idx + d] && frames[idx + d].complete) { img = frames[idx + d]; break; }
            }
            if (!img || !img.complete) return;
          }
          lastDrawn = idx;
          var cw = canvas.width, ch = canvas.height;
          var scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
          var w = img.naturalWidth * scale, h = img.naturalHeight * scale;
          var x = (cw - w) / 2;
          // Ponto focal: mantém o cowboy (terço superior do quadro) sempre visível,
          // mesmo quando a tela larga corta as laterais do quadro retrato.
          var y = ch * 0.40 - h * 0.27;
          y = Math.max(ch - h, Math.min(0, y));
          ctx.clearRect(0, 0, cw, ch);
          ctx.drawImage(img, x, y, w, h);
        }

        function loadFrames() {
          var i = 0;
          var BATCH = 4;
          function nextBatch() {
            var end = Math.min(i + BATCH, TOTAL);
            for (; i < end; i++) {
              (function (k) {
                var im = new Image();
                im.onload = function () { loadedCount++; };
                im.src = frameSrc(k);
                frames[k] = im;
              })(i);
            }
            if (i < TOTAL) setTimeout(nextBatch, 30);
          }
          nextBatch();
        }

        function heroProgress() {
          var rect = track.getBoundingClientRect();
          var total = rect.height - window.innerHeight;
          if (total <= 0) return 0;
          var p = -rect.top / total;
          return Math.max(0, Math.min(1, p));
        }

        function setPhase(p) {
          var active = p < 0.38 ? 0 : p < 0.72 ? 1 : 2;
          phases.forEach(function (el, i) {
            el.classList.toggle('on', i === active);
          });
          hint.style.opacity = p > 0.04 ? '0' : '1';
          progressBar.style.width = (p * 100).toFixed(1) + '%';
        }

        var ticking = false;
        function onScroll() {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(function () {
            ticking = false;
            var p = heroProgress();
            targetFrame = p * (TOTAL - 1);
            setPhase(p);
          });
        }

        function animate() {
          currentFrame += (targetFrame - currentFrame) * 0.16;
          if (Math.abs(targetFrame - currentFrame) < 0.02) currentFrame = targetFrame;
          draw();
          requestAnimationFrame(animate);
        }

        if (reduced) {
          // Sem animação: mantém o pôster e mostra a chamada final
          canvas.style.display = 'none';
          phases.forEach(function (el, i) { el.classList.toggle('on', i === 2); });
          hint.style.display = 'none';
          return;
        }

        window.addEventListener('resize', sizeCanvas, { passive: true });
        window.addEventListener('scroll', onScroll, { passive: true });
        sizeCanvas();
        loadFrames();
        onScroll();
        animate();
      }
