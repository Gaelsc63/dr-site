document.addEventListener('DOMContentLoaded', () => {
  /* ==============================
     Carrusel de Presentación
     ============================== */
  const carousel = document.getElementById('carousel');
  if (carousel) {
    let autoScroll, touchStartX;
    const step = () => carousel.clientWidth;

    function startAutoScroll() {
      autoScroll = setInterval(() => {
        const scrollStep = step();
        if (carousel.scrollLeft + scrollStep >= carousel.scrollWidth - scrollStep) {
          carousel.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          carousel.scrollBy({ left: scrollStep, behavior: 'smooth' });
        }
      }, 3000);
    }

    function resetAutoScroll() {
      clearInterval(autoScroll);
      startAutoScroll();
    }

    carousel.addEventListener('touchstart', e => {
      touchStartX = e.touches[0].clientX;
      clearInterval(autoScroll);
    });

    carousel.addEventListener('touchend', e => {
      const diff = touchStartX - e.changedTouches[0].clientX;
      const scrollStep = step();
      if (diff > 50) {
        carousel.scrollBy({ left: scrollStep, behavior: 'smooth' });
      } else if (diff < -50) {
        carousel.scrollBy({ left: -scrollStep, behavior: 'smooth' });
      }
      resetAutoScroll();
    });

    startAutoScroll();
    window.addEventListener('resize', resetAutoScroll);
  }

  /* ==============================
     Carrusel de Procedimientos
     ============================== */
  const procCarousel = document.getElementById('carousel-procedimientos');
  if (procCarousel) {
    // 1) Observer para resaltar la imagen centrada
    const procImages = procCarousel.querySelectorAll('img.carousel-img');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => e.target.classList.toggle('active', e.isIntersecting));
    }, {
      root: procCarousel,
      threshold: 0.6
    });
    procImages.forEach(img => observer.observe(img));

    // 2) Auto-scroll responsive
    const wrapper = procCarousel.parentElement; // .carousel-wrapper
    let procAuto, procTouchStartX;

    function getSlideWidth() {
      // 70% del ancho visible del wrapper, coincide con grid-auto-columns: 70%
      return wrapper.clientWidth * 0.7;
    }

    function startProcAuto() {
      procAuto = setInterval(() => {
        const slideW = getSlideWidth();
        if (procCarousel.scrollLeft + slideW >= procCarousel.scrollWidth - slideW) {
          procCarousel.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          procCarousel.scrollBy({ left: slideW, behavior: 'smooth' });
        }
      }, 3000);
    }

    function resetProcAuto() {
      clearInterval(procAuto);
      startProcAuto();
    }

    procCarousel.addEventListener('touchstart', e => {
      procTouchStartX = e.touches[0].clientX;
      clearInterval(procAuto);
    });

    procCarousel.addEventListener('touchend', e => {
      const diff = procTouchStartX - e.changedTouches[0].clientX;
      const slideW = getSlideWidth();
      if (diff > 50) {
        procCarousel.scrollBy({ left: slideW, behavior: 'smooth' });
      } else if (diff < -50) {
        procCarousel.scrollBy({ left: -slideW, behavior: 'smooth' });
      }
      resetProcAuto();
    });

    procCarousel.addEventListener('mouseenter', () => clearInterval(procAuto));
    procCarousel.addEventListener('mouseleave', resetProcAuto);
    window.addEventListener('resize', resetProcAuto);

    startProcAuto();
  }
});

