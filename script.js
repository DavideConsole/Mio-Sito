document.addEventListener('DOMContentLoaded', () => {
    
    // 1. INIZIALIZZAZIONE ICONE (Lucide)
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. GESTIONE HEADER ALLO SCROLL
    const header = document.querySelector('#main-header');
    
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };

    // 3. ANIMAZIONE "REVEAL" (Elementi che appaiono scorrendo)
    // Usiamo l'Intersection Observer API, molto più performante dei vecchi metodi
    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Una volta animato, smettiamo di osservarlo per risparmiare risorse
                observer.unobserve(entry.target);
            }
        });
    };

    const revealObserver = new IntersectionObserver(revealCallback, {
        threshold: 0.15 // L'elemento deve essere visibile al 15% per attivarsi
    });

    const elementsToReveal = document.querySelectorAll('.reveal');
    elementsToReveal.forEach(el => revealObserver.observe(el));

    // 4. SMOOTH SCROLL PER I LINK INTERNI
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80, // Offset per l'header fisso
                    behavior: 'smooth'
                });
            }
        });
    });

    // Event Listeners
    window.addEventListener('scroll', handleScroll);
});

document.addEventListener('mousemove', (e) => {
    // Effetto parallasse sugli sfondi colorati (blob)
    const x = (window.innerWidth - e.pageX * 2) / 100;
    const y = (window.innerHeight - e.pageY * 2) / 100;
    
    document.querySelectorAll('.parallax-deco').forEach(deco => {
        deco.style.transform = `translateX(${x}px) translateY(${y}px)`;
    });

    // Effetto magnetico sull'immagine profilo
    const img = document.querySelector('.main-parallax');
    const rect = img.getBoundingClientRect();
    const imgX = (e.clientX - rect.left) / rect.width - 0.5;
    const imgY = (e.clientY - rect.top) / rect.height - 0.5;
    
    img.style.transform = `perspective(1000px) rotateY(${imgX * 10}deg) rotateX(${-imgY * 10}deg)`;
});