/* ==========================================================================
   Aventura Rincón Ecolodge — script.js
   Navbar scroll (logo fixo), reveal, magnetic button, carrossel, tilt cards, modal
   ========================================================================== */

(function () {
  'use strict';

  // ---------- Navbar: logo fixo, menu sempre visível, fundo escurece ao rolar ----------
  var navbar = document.getElementById('navbar');
  var lastScroll = window.pageYOffset || document.documentElement.scrollTop;

  function onScroll() {
    var currentScroll = window.pageYOffset || document.documentElement.scrollTop;
    if (currentScroll > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = currentScroll;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- Menú drawer móvil (hamburguesa) ----------
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.querySelector('.nav-menu');
  var navOverlay = document.querySelector('.nav-overlay');

  if (navToggle && navMenu) {
    var abierto = false;
    function alternarMenu() {
      abierto = !abierto;
      navToggle.classList.toggle('activo', abierto);
      navMenu.classList.toggle('activo', abierto);
      if (navOverlay) navOverlay.classList.toggle('activo', abierto);
      document.body.classList.toggle('menu-aberto', abierto);
    }
    navToggle.addEventListener('click', alternarMenu);
    if (navOverlay) navOverlay.addEventListener('click', function () {
      if (abierto) alternarMenu();
    });
    // Cierra al navegar a una página
    navMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { if (abierto) alternarMenu(); });
    });
  }

  // ---------- Scroll reveal via IntersectionObserver ----------
  var reveals = document.querySelectorAll('.reveal');
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach(function (el) { observer.observe(el); });

  // ---------- Magnetic button (hover é CSS; :active é escala sutil) ----------
  document.querySelectorAll('.magnetic-btn').forEach(function (btn) {
    btn.addEventListener('mousemove', function () {});
  });

  // ---------- Carrossel da galeria ----------
  var track = document.querySelector('.carrossel-track');
  var slides = document.querySelectorAll('.carrossel .slide');
  var pontos = document.querySelectorAll('.ponto');
  var btnPrev = document.querySelector('.btn-carrossel-prev');
  var btnNext = document.querySelector('.btn-carrossel-next');
  var carrosselEl = document.querySelector('.carrossel');
  var index = 0;
  var total = slides.length;
  var timer = null;
  var velocidade = 4500; // intervalo confortável entre imagens
  var reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function irParaSlide(i) {
    index = (i % total + total) % total;
    track.style.transform = 'translateX(-' + index * 100 + '%)';
    slides.forEach(function (s, k) { s.classList.toggle('ativo', k === index); });
    pontos.forEach(function (p, k) { p.classList.toggle('ativo', k === index); });
    reiniciarTimer();
  }

  function proximoSlide() { irParaSlide(index + 1); }
  function anteriorSlide() { irParaSlide(index - 1); }

  if (btnNext) btnNext.addEventListener('click', proximoSlide);
  if (btnPrev) btnPrev.addEventListener('click', anteriorSlide);
  pontos.forEach(function (p, i) {
    p.addEventListener('click', function () { irParaSlide(i); });
  });

  function iniciarTimer() {
    if (reduzMovimento || timer) return;
    timer = setInterval(proximoSlide, velocidade);
  }
  function reiniciarTimer() {
    clearInterval(timer);
    timer = null;
    iniciarTimer();
  }
  if (track && !reduzMovimento) iniciarTimer();

  if (carrosselEl) {
    carrosselEl.addEventListener('mouseenter', function () { clearInterval(timer); timer = null; });
    carrosselEl.addEventListener('mouseleave', iniciarTimer);

    // ---------- Navegação por toque (móvel) ----------
    var toqueX = 0;
    var toqueIniciado = false;
    carrosselEl.addEventListener('touchstart', function (e) {
      toqueX = e.touches[0].clientX;
      toqueIniciado = true;
      clearInterval(timer);
      timer = null;
    }, { passive: true });
    carrosselEl.addEventListener('touchend', function (e) {
      if (!toqueIniciado) return;
      var dif = e.changedTouches[0].clientX - toqueX;
      if (Math.abs(dif) > 40) {
        if (dif > 0) anteriorSlide(); else proximoSlide();
      }
      toqueIniciado = false;
      iniciarTimer();
    }, { passive: true });
  }

  // ---------- Tilt card (cabanas e destaques da galeria) ----------
  var tiltFactor = 0.18;
  var currentRotX = 0;
  var currentRotY = 0;
  var targetRotX = 0;
  var targetRotY = 0;

  function setupTilt(card) {
    var inner = card.querySelector('.cabin-card-inner, .tilt-card-inner');
    if (!inner) return;
    var rotX = 0, rotY = 0;
    var targetX = 0, targetY = 0;

    function animar() {
      rotX += (targetX - rotX) * tiltFactor;
      rotY += (targetY - rotY) * tiltFactor;
      inner.style.transform = 'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg)';
      if (Math.abs(targetX - rotX) > 0.01 || Math.abs(targetY - rotY) > 0.01) {
        requestAnimationFrame(animar);
      }
    }

    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = e.clientX - rect.left;
      var y = e.clientY - rect.top;
      var cx = rect.width / 2;
      var cy = rect.height / 2;
      targetX = ((y - cy) / cy) * -6;
      targetY = ((x - cx) / cx) * 6;
      requestAnimationFrame(animar);
    });
    card.addEventListener('mouseleave', function () {
      targetX = 0;
      targetY = 0;
      requestAnimationFrame(animar);
    });
  }
  document.querySelectorAll('.cabin-card, .tilt-card').forEach(setupTilt);

  // ---------- Modal lightbox ----------
  var modal = document.getElementById('modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'modal';
    modal.className = 'modal';
    modal.innerHTML =
      '<button class="btn-fechar-modal" aria-label="Fechar">✕</button>' +
      '<div class="modal-conteudo">' +
      '<img id="modal-img" src="" alt="">' +
      '<div class="modal-legenda" id="modal-legenda"></div>' +
      '</div>';
    document.body.appendChild(modal);
  }
  var modalImg = document.getElementById('modal-img');
  var modalLegenda = document.getElementById('modal-legenda');
  var btnFechar = modal.querySelector('.btn-fechar-modal');

  function abrirModal(src, legenda) {
    modalImg.src = src;
    modalLegenda.textContent = legenda || '';
    modal.classList.add('ativo');
    document.body.style.overflow = 'hidden';
  }
  function fecharModal() {
    modal.classList.remove('ativo');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.cabin-card, .tilt-card, .galeria-item').forEach(function (el) {
    el.addEventListener('click', function () {
      var img = el.querySelector('img');
      var h = el.querySelector('h3, h4') || el.querySelector('.slide-legenda h3');
      if (img) abrirModal(img.src, h ? h.textContent : '');
    });
  });
  btnFechar.addEventListener('click', fecharModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) fecharModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fecharModal();
  });

})();
