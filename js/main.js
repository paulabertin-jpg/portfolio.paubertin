/* ==========================================================
   Reels: se reproducen en silencio al pasar el mouse y con
   sonido al tocarlos. Filtros por categoría.
   ========================================================== */

const reels = document.querySelectorAll('.reel');
const puedeHover = window.matchMedia('(hover: hover)').matches;

function pausarOtros(actual) {
    reels.forEach((r) => {
        if (r !== actual) {
            const v = r.querySelector('video');
            v.pause();
            v.muted = true;
            r.classList.remove('con-sonido');
        }
    });
}

reels.forEach((reel) => {
    const boton = reel.querySelector('.reel-pantalla');
    const video = reel.querySelector('video');

    if (puedeHover) {
        boton.addEventListener('mouseenter', () => {
            if (video.paused) video.play().catch(() => {});
        });
        boton.addEventListener('mouseleave', () => {
            if (!reel.classList.contains('con-sonido')) video.pause();
        });
    }

    // tocar: reproduce con sonido; tocar de nuevo: pausa
    boton.addEventListener('click', () => {
        const sonando = reel.classList.contains('con-sonido') && !video.paused;
        pausarOtros(reel);
        if (sonando) {
            video.pause();
            video.muted = true;
            reel.classList.remove('con-sonido');
        } else {
            video.muted = false;
            video.play().catch(() => {});
            reel.classList.add('con-sonido');
        }
    });
});

// ---------- Filtros ----------
const filtros = document.querySelectorAll('.filtro');

filtros.forEach((filtro) => {
    filtro.addEventListener('click', () => {
        const elegido = filtro.dataset.filtro;
        filtros.forEach((f) => {
            const activo = f === filtro;
            f.classList.toggle('activo', activo);
            f.setAttribute('aria-pressed', activo);
        });
        pausarOtros(null);
        reels.forEach((reel) => {
            const cats = reel.dataset.cat.split(' ');
            reel.hidden = !(elegido === 'todo' || cats.includes(elegido));
        });
    });
});

// ---------- Videos chiquitos de la frase: se pausan si no se ven ----------
const telefonos = document.querySelectorAll('.mini video');
if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entradas) => {
        entradas.forEach((e) => {
            if (e.isIntersecting) e.target.play().catch(() => {});
            else e.target.pause();
        });
    });
    telefonos.forEach((v) => obs.observe(v));
}
