const phrases = [
            "Diseña tu negocio",
            "Crea tu futuro",
            "Lidera el mercado",
            "Innova tu marca",
            "Escala tus ventas",
            "Emprende hoy",
            "Transforma ideas"
        ];

        const reel = document.getElementById('reel');
        const windowEl = document.getElementById('revolverWindow');
        const statusEl = document.getElementById('status');
        
        let isHovered = false;
        let isAnimating = false;
        const itemHeight = 60;

        // Inicializar el reel con muchas copias para el efecto visual de giro rápido
        function setupReel(centerPhrase) {
            reel.innerHTML = '';
            // Creamos un array largo mezclando frases para el efecto de "rueda"
            const displayList = [...phrases, ...phrases, ...phrases, centerPhrase];
            displayList.forEach(text => {
                const div = document.createElement('div');
                div.className = 'text-item';
                div.textContent = text;
                reel.appendChild(div);
            });
            // Posicionar al final (donde está la frase objetivo)
            reel.style.transform = `translateY(-${(displayList.length - 1) * itemHeight}px)`;
        }

        // Estado inicial
        setupReel(phrases[0]);

        windowEl.addEventListener('mouseenter', () => {
            isHovered = true;
            windowEl.classList.add('is-paused');
            statusEl.textContent = "Animación pausada";
        });

        windowEl.addEventListener('mouseleave', () => {
            isHovered = false;
            windowEl.classList.remove('is-paused');
            statusEl.textContent = "Próximo giro en 10s...";
        });

        function animateRevolver() {
            if (isHovered || isAnimating) return;

            isAnimating = true;
            const targetPhrase = phrases[Math.floor(Math.random() * phrases.length)];
            
            // Configuración de la animación
            const duration = 4000; // 4 segundos de giro
            const startTime = performance.now();
            
            // Altura total de la que venimos (estamos al final de una lista de 3 listas + 1)
            const totalItems = (phrases.length * 3) + 1;
            const startPos = (totalItems - 1) * itemHeight;

            function step(currentTime) {
                if (isHovered) {
                    finishAnimation(targetPhrase);
                    return;
                }

                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Easing function: easeOutQuart (frenado muy suave al final)
                const easing = 1 - Math.pow(1 - progress, 4);
                
                // Calculamos la posición: queremos que parezca que sube y baja
                // Usamos un módulo para que se repita el movimiento de "scroll"
                const currentY = startPos * (1 - easing);
                
                reel.style.transform = `translateY(-${currentY}px)`;

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    finishAnimation(targetPhrase);
                }
            }

            requestAnimationFrame(step);
        }

        function finishAnimation(phrase) {
            isAnimating = false;
            setupReel(phrase); // Resetear el reel con la nueva frase centrada
            if(!isHovered) statusEl.textContent = "Próximo giro en 10s...";
        }

        // Bucle de 10 segundos
        setInterval(() => {
            if (!isHovered) {
                animateRevolver();
            }
        }, 10000);

        // Primer giro a los 3 segundos
        setTimeout(animateRevolver, 3000);




        /*     CAROUSEL */



         const slidesContainer = document.getElementById('slides');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const dots = document.querySelectorAll('.dot');
        
        let counter = 0;
        const totalSlides = 4;

        function updateCarousel() {
            slidesContainer.style.transform = `translateX(${-counter * 100}%)`;
            
            // Actualizar puntos
            dots.forEach(dot => dot.classList.remove('active'));
            dots[counter].classList.add('active');
        }

        nextBtn.addEventListener('click', () => {
            counter = (counter + 1) % totalSlides;
            updateCarousel();
        });

        prevBtn.addEventListener('click', () => {
            counter = (counter - 1 + totalSlides) % totalSlides;
            updateCarousel();
        });

        // Eventos para los puntos
        dots.forEach(dot => {
            dot.addEventListener('click', (e) => {
                counter = parseInt(e.target.dataset.index);
                updateCarousel();
            });
        });

        // Cambio automático cada 5 segundos
        setInterval(() => {
            counter = (counter + 1) % totalSlides;
            updateCarousel();
        }, 5000);