$(document).ready(function () {

    // Ensure dark mode (matching the image)
    $("body").removeClass("light-mode");
    localStorage.setItem("theme", "dark");

    // --- SCROLL ANIMATION OBSERVER FOR SKILL PILLS & PROJECTS ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            let el = $(entry.target);
            
            if (entry.isIntersecting) {
                // When element enters the screen: Reveal it
                el.removeClass("scroll-hidden");
                
                // Clear any existing timeout
                if (el.data('timeout')) clearTimeout(el.data('timeout'));
                
                // Remove transition delay after animation finishes so hover effect is instant
                let to = setTimeout(() => { 
                    el.css("transition-delay", "0s"); 
                }, 1000);
                el.data('timeout', to);
                
            } else {
                // When element leaves the screen: Hide it again!
                if (el.data('timeout')) clearTimeout(el.data('timeout'));
                el.addClass("scroll-hidden");
                
                // Restore its original staggered delay for the NEXT time it enters the screen
                if (el.hasClass("skill-pill")) {
                    let index = el.index();
                    el.css("transition-delay", (index * 0.1) + "s");
                } else {
                    el.css("transition-delay", "0.2s");
                }
            }
        });
    }, { threshold: 0.1 });

    $(".skill-pill").each(function() {
        let index = $(this).index();
        $(this).addClass("scroll-hidden"); // hide initially
        $(this).css("transition-delay", (index * 0.1) + "s");
        observer.observe(this);
    });

    $(".project-row").each(function() {
        $(this).addClass("scroll-hidden");
        $(this).css("transition-delay", "0.2s");
        observer.observe(this);
    });

    // --- TYPING EFFECT ---
    const textToType = "Python Full Stack Developer";
    let typeIndex = 0;
    const typeSpeed = 80;
    
    function typeWriter() {
        if (typeIndex < textToType.length) {
            $("#typewriter").append(textToType.charAt(typeIndex));
            typeIndex++;
            setTimeout(typeWriter, typeSpeed);
        }
    }
    
    // Start typing after a delay to sync with fade-in
    setTimeout(typeWriter, 1200);

    // --- PARTICLES & PARALLAX EFFECT ---
    const canvas = document.getElementById("particlesCanvas");
    if (canvas) {
        const ctx = canvas.getContext("2d");
        let particlesArray = [];
        let mouse = { x: null, y: null };

        function initCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        initCanvas();
        window.addEventListener('resize', initCanvas);

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.x;
            mouse.y = e.y;
            // Parallax effect on blobs
            const xOffset = (e.x / window.innerWidth - 0.5) * 30;
            const yOffset = (e.y / window.innerHeight - 0.5) * 30;
            $(".blob-1").css("transform", `translate(${xOffset}px, ${yOffset}px)`);
            $(".blob-2").css("transform", `translate(${-xOffset}px, ${-yOffset}px)`);
            $(".blob-3").css("transform", `translate(${xOffset * 1.5}px, ${-yOffset * 1.5}px)`);
        });

        class NetworkParticle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.isDrifter = Math.random() > 0.8;
                this.radius = this.isDrifter ? Math.random() * 2 + 1 : Math.random() * 1.5 + 0.5;
                // Slower movement
                this.speedX = this.isDrifter ? (Math.random() * 0.2 - 0.1) : (Math.random() * 0.4 - 0.2);
                this.speedY = this.isDrifter ? (Math.random() * 0.2 - 0.1) : (Math.random() * 0.4 - 0.2);
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
                if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
            }
            draw() {
                if (this.isDrifter) {
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
                    ctx.shadowBlur = 10;
                    ctx.shadowColor = '#ffffff';
                } else {
                    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
                    ctx.shadowBlur = 0;
                }
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        function initParticles() {
            particlesArray = [];
            // Less dense particles
            let numParticles = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 80);
            for (let i = 0; i < numParticles; i++) {
                particlesArray.push(new NetworkParticle());
            }
        }
        initParticles();

        function connectParticles() {
            let maxDistance = 140;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    if (particlesArray[a].isDrifter || particlesArray[b].isDrifter) continue; // Drifters don't connect
                    
                    let dx = particlesArray[a].x - particlesArray[b].x;
                    let dy = particlesArray[a].y - particlesArray[b].y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < maxDistance) {
                        let opacity = 1 - (distance / maxDistance);
                        ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.3})`; // White connections
                        ctx.lineWidth = 1;
                        ctx.beginPath();
                        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        ctx.stroke();
                    }
                }
            }
        }

        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
                particlesArray[i].draw();
            }
            connectParticles();
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }
});
