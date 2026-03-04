document.addEventListener('DOMContentLoaded', () => {

    // 0. Toggle de Tema Claro/Oscuro
    const themeBtn = document.getElementById('theme-toggle');
    const iconSun = document.querySelector('.icon-sun');
    const iconMoon = document.querySelector('.icon-moon');

    // Revisar preferencia o tema guardado
    let savedTheme = localStorage.getItem('theme') || 'light';

    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            iconMoon.style.display = 'none';
            iconSun.style.display = 'block';
        } else {
            document.documentElement.removeAttribute('data-theme');
            iconSun.style.display = 'none';
            iconMoon.style.display = 'block';
        }
        localStorage.setItem('theme', theme);
    };

    applyTheme(savedTheme);

    themeBtn.addEventListener('click', () => {
        savedTheme = savedTheme === 'light' ? 'dark' : 'light';
        applyTheme(savedTheme);
    });

    // 1. Loader y animaciones de entrada (Estilo Dousan)
    const loader = document.querySelector('.loader');

    setTimeout(() => {
        if (loader) loader.classList.add('loaded');

        setTimeout(() => {
            document.body.classList.add('ready');
        }, 300);
    }, 1200);

    // 2. Smooth Scroll Inercial (Lenis)
    let lenis;
    if (typeof Lenis !== 'undefined') {
        lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2
        });

        function raf(time) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
    }

    // 3. Scroll Reveal para Secciones
    const sections = document.querySelectorAll('.fade-in-section');

    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.15
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 3.5. Efecto Parallax súper suave en Proyectos (Estilo Dousan)
    const parallaxImages = document.querySelectorAll('.parallax-img');

    // Si lenis está activo nos enlazamos a su animacion de scroll, si no, al evento nativo de window
    const updateParallax = () => {
        parallaxImages.forEach(img => {
            // El contendor padre
            const parent = img.parentElement;
            const parentRect = parent.getBoundingClientRect();

            // Calculamos cuánto ha entrado por la pantalla
            const scrollPos = window.innerHeight - parentRect.top;
            const scrollTotal = window.innerHeight + parentRect.height;

            // % de scroll entre 0 y 1
            let percent = scrollPos / scrollTotal;
            if (percent < 0) percent = 0;
            if (percent > 1) percent = 1;

            // Movemos la imagen de -15% a 0 para el efecto inmersivo
            // La imagen en css tiene height: 130%, por lo que tiene de sobra para moverse dentro del contenedor
            const yMovement = -15 + (percent * 15);

            img.style.transform = `translateY(${yMovement}%)`;
        });
    };

    if (lenis) {
        lenis.on('scroll', updateParallax);
    } else {
        window.addEventListener('scroll', updateParallax);
    }
    updateParallax(); // Initial call

    // 4. Lógica del Cursor Personalizado
    const cursor = document.querySelector('.custom-cursor');
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (cursor && !isTouchDevice) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let cursorX = mouseX;
        let cursorY = mouseY;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const renderCursor = () => {
            cursorX += (mouseX - cursorX) * 0.2;
            cursorY += (mouseY - cursorY) * 0.2;

            cursor.style.transform = `translate(${cursorX}px, ${cursorY}px) translate(-50%, -50%)`;
            requestAnimationFrame(renderCursor);
        };
        requestAnimationFrame(renderCursor);

        // Hover en enlaces interactivos
        const interactiveElements = document.querySelectorAll('a, button, .project-card');

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.width = '60px';
                cursor.style.height = '60px';
                cursor.style.background = '#FFFFFF'; /* Círculo sólido blanco para inversión perfecta */
                cursor.style.border = 'none';
                cursor.style.mixBlendMode = 'difference'; /* Inversión contra el fondo para claridad total */
            });

            el.addEventListener('mouseleave', () => {
                cursor.style.width = '15px';
                cursor.style.height = '15px';
                cursor.style.background = 'var(--accent)';
                cursor.style.border = 'none';
                cursor.style.mixBlendMode = 'normal';
            });
        });
    } else {
        if (cursor) cursor.style.display = 'none';
        document.body.style.cursor = 'auto';
    }
});
