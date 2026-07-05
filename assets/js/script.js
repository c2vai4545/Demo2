/* ============================================
   DATOS DE LA EMPRESA
   Centralizados acá para editar sin buscar en HTML
   ============================================ */
const companyData = {
  nombre: "Mecánica Rivera – Taller Integral Automotriz",
  eslogan: "Tecnología, precisión y confianza para tu vehículo.",
  direccion: "Av. General Rivera 3456, Montevideo",
  telefono: "+598 98 765 432",
  email: "info@mecanicarivera.com.uy",
  whatsappURL: "https://wa.me/59898765432?text=Hola%2C%20quiero%20solicitar%20un%20presupuesto%20sin%20cargo%20para%20mi%20veh%C3%ADculo.",
  horarios: "Lunes a viernes de 8:00 a 18:00. Sábados de 8:00 a 13:00.",
  fundacion: 2008,
  sliderImages: [
    {
      src: 'placeholder1.jpg',
      title: 'Cuidamos tu auto como si fuera nuestro.',
      subtitle: 'Servicio integral para todas las marcas. Diagnóstico computarizado, repuestos originales y garantía escrita.'
    },
    {
      src: 'placeholder2.jpg',
      title: 'Tecnología de precisión para diagnósticos exactos.',
      subtitle: 'Equipo de última generación. Resultados en minutos.'
    },
    {
      src: 'placeholder3.jpg',
      title: 'Más de 1.000 clientes satisfechos nos recomiendan.',
      subtitle: 'Atención personalizada, presupuesto sin cargo y entrega puntual.'
    }
  ]
};

/* ============================================
   INYECCIÓN DE DATOS
   Toma la info de companyData y la inserta en el DOM
   ============================================ */
function injectCompanyData() {
  /* --- Hero slider --- */
  const slider = document.getElementById('hero-slider');
  if (slider) {
    const gradients = [
      'linear-gradient(135deg, #1a2a3a, #2d3436)',
      'linear-gradient(135deg, #1a3a2a, #2d3436)',
      'linear-gradient(135deg, #3a2a1a, #2d3436)'
    ];
    slider.innerHTML = companyData.sliderImages.map((img, i) => {
      return `<div class="slide${i === 0 ? ' active' : ''}">
        <div class="slide-bg" style="background: ${gradients[i]}"></div>
        <div class="slide-content">
          <h1>${img.title}</h1>
          <p>${img.subtitle}</p>
          <a href="#contacto" class="btn-slide">Pedí tu presupuesto sin cargo</a>
        </div>
      </div>`;
    }).join('');
  }

  /* --- Contacto: dirección, teléfono, email, horarios --- */
  const addrEl = document.getElementById('company-address');
  if (addrEl) addrEl.textContent = companyData.direccion;

  const phoneLink = document.getElementById('company-phone-link');
  if (phoneLink) {
    phoneLink.textContent = companyData.telefono;
    phoneLink.href = 'tel:' + companyData.telefono.replace(/\s/g, '');
  }

  const emailLink = document.getElementById('company-email-link');
  if (emailLink) {
    emailLink.textContent = companyData.email;
    emailLink.href = 'mailto:' + companyData.email;
  }

  const hoursEl = document.getElementById('company-hours');
  if (hoursEl) hoursEl.textContent = companyData.horarios;

  /* --- Botón WhatsApp flotante --- */
  const waBtn = document.getElementById('whatsapp-btn');
  if (waBtn) waBtn.href = companyData.whatsappURL;

  /* --- Footer año dinámico --- */
  const footerEl = document.getElementById('footer-text');
  if (footerEl) {
    const year = new Date().getFullYear();
    footerEl.textContent = '\u00A9 ' + year + ' Mecánica Rivera. Todos los derechos reservados.';
  }

  /* --- Título de la pestaña --- */
  document.title = companyData.nombre;
}

/* ============================================
   HERO SLIDER
   Autoplay 5s, flechas y dots
   ============================================ */
function initHeroSlider() {
  const slides = document.querySelectorAll('#hero-slider .slide');
  const dotsContainer = document.getElementById('slider-dots');

  if (!slides.length) return;

  let current = 0;
  let timer = null;

  /* Crear dots */
  if (dotsContainer) {
    dotsContainer.innerHTML = '';
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Ir al slide ' + (i + 1));
      dot.addEventListener('click', function () {
        goToSlide(i);
        restartAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function goToSlide(index) {
    slides.forEach(function (s) { s.classList.remove('active'); });
    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach(function (d) { d.classList.remove('active'); });
    }
    current = ((index % slides.length) + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (dotsContainer && dotsContainer.children[current]) {
      dotsContainer.children[current].classList.add('active');
    }
  }

  function nextSlide() { goToSlide(current + 1); }
  function prevSlide() { goToSlide(current - 1); }

  function startAutoplay() { stopAutoplay(); timer = setInterval(nextSlide, 5000); }
  function stopAutoplay() { if (timer) { clearInterval(timer); timer = null; } }
  function restartAutoplay() { startAutoplay(); }

  /* Flechas */
  const prevBtn = document.querySelector('.slider-arrow.prev');
  const nextBtn = document.querySelector('.slider-arrow.next');
  if (prevBtn) prevBtn.addEventListener('click', function () { prevSlide(); restartAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', function () { nextSlide(); restartAutoplay(); });

  /* Pausa en hover sobre el hero */
  const hero = document.querySelector('.hero');
  if (hero) {
    hero.addEventListener('mouseenter', stopAutoplay);
    hero.addEventListener('mouseleave', startAutoplay);
  }

  startAutoplay();
}

/* ============================================
   CARRUSEL DE TRABAJOS — COVER FLOW 3D
   Cards apiladas con efecto 3D tipo Cover Flow.
   Autoplay cada 5 s, pausa al hover, wrap-around.
   ============================================ */
function initWorkCarousel() {
  const track = document.getElementById('carousel-track');
  const cards = track ? Array.from(track.querySelectorAll('.carousel-card')) : [];
  const dotsContainer = document.getElementById('carousel-dots');

  if (!track || !cards.length) return;

  let current = 0;
  let timer = null;

  /* Renderiza cada card según su distancia a la actual */
  function render() {
    var isMobile = window.innerWidth <= 768;
    var gapNear = isMobile ? 260 : 320;
    var gapFar = isMobile ? 400 : 520;
    var n = cards.length;

    cards.forEach(function (card, i) {
      var diff = i - current;

      /* Wrap-around: distancia más corta */
      if (diff > n / 2) diff -= n;
      if (diff < -(n / 2)) diff += n;

      var tX, scale, rY, opacity, zIdx;

      if (diff === 0) {
        tX = '-50%';
        scale = 1;
        rY = '0deg';
        opacity = 1;
        zIdx = 10;
      } else if (diff === -1) {
        tX = 'calc(-50% - ' + gapNear + 'px)';
        scale = 0.78;
        rY = '35deg';
        opacity = 0.7;
        zIdx = 5;
      } else if (diff === 1) {
        tX = 'calc(-50% + ' + gapNear + 'px)';
        scale = 0.78;
        rY = '-35deg';
        opacity = 0.7;
        zIdx = 5;
      } else if (diff === -2) {
        tX = 'calc(-50% - ' + gapFar + 'px)';
        scale = 0.55;
        rY = '45deg';
        opacity = 0.25;
        zIdx = 3;
      } else if (diff === 2) {
        tX = 'calc(-50% + ' + gapFar + 'px)';
        scale = 0.55;
        rY = '-45deg';
        opacity = 0.25;
        zIdx = 3;
      } else {
        tX = '-50%';
        scale = 0.3;
        rY = '0deg';
        opacity = 0;
        zIdx = 1;
      }

      card.style.transform = 'translateX(' + tX + ') scale(' + scale + ') rotateY(' + rY + ')';
      card.style.opacity = opacity;
      card.style.zIndex = zIdx;
    });

    /* Actualizar dots */
    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach(function (dot, i) {
        dot.classList.toggle('active', i === current);
      });
    }
  }

  /* Crea un dot por cada card */
  function buildDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    cards.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Ir a tarjeta ' + (i + 1));
      dot.addEventListener('click', function () {
        goToCard(i);
        restartAutoplay();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function goToCard(index) {
    current = ((index % cards.length) + cards.length) % cards.length;
    render();
  }

  function nextCard() { goToCard(current + 1); }
  function prevCard() { goToCard(current - 1); }

  /* Autoplay: 5 segundos */
  function startAutoplay() { stopAutoplay(); timer = setInterval(nextCard, 5000); }
  function stopAutoplay() { if (timer) { clearInterval(timer); timer = null; } }
  function restartAutoplay() { startAutoplay(); }

  /* Flechas */
  var prevBtn = document.querySelector('.carousel-arrow.prev');
  var nextBtn = document.querySelector('.carousel-arrow.next');
  if (prevBtn) prevBtn.addEventListener('click', function () { prevCard(); restartAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', function () { nextCard(); restartAutoplay(); });

  /* Pausa al hover */
  var wrapper = document.querySelector('.carousel-wrapper');
  if (wrapper) {
    wrapper.addEventListener('mouseenter', stopAutoplay);
    wrapper.addEventListener('mouseleave', startAutoplay);
  }

  /* Re-render al redimensionar (cambia gap según viewport) */
  var resizeTimeout;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(render, 250);
  });

  buildDots();
  goToCard(0);
  startAutoplay();
}

/* ============================================
   MENÚ HAMBURGUESA
   Abre/cierra el menú en mobile
   ============================================ */
function initHamburgerMenu() {
  var toggle = document.getElementById('nav-toggle');
  var menu = document.getElementById('nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    menu.classList.toggle('open');
    var icon = toggle.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });

  /* Cerrar al hacer clic en un enlace */
  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('open');
      var icon = toggle.querySelector('i');
      if (icon) {
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
      }
    });
  });
}

/* ============================================
   SCROLL SUAVE
   Navegación por anclas con offset del navbar
   ============================================ */
function initSmoothScroll() {
  var nav = document.getElementById('navbar');
  var navHeight = nav ? nav.offsetHeight : 0;

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });
}

/* ============================================
   FORMULARIO DE CONTACTO
   Previene recarga, muestra mensaje de éxito
   ============================================ */
function initContactForm() {
  var form = document.getElementById('contact-form');
  var success = document.getElementById('form-success');

  if (!form || !success) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.reset();
    form.classList.add('hidden');
    success.classList.remove('hidden');

    /* Ocultar el mensaje después de 6 s */
    setTimeout(function () {
      success.classList.add('hidden');
      form.classList.remove('hidden');
    }, 6000);
  });
}

/* ============================================
   INICIALIZACIÓN
   ============================================ */
document.addEventListener('DOMContentLoaded', function () {
  injectCompanyData();
  initHeroSlider();
  initWorkCarousel();
  initHamburgerMenu();
  initSmoothScroll();
  initContactForm();
});
