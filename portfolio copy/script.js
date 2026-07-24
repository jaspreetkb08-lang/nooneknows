document.addEventListener("DOMContentLoaded", () => {

    const wheel = document.getElementById('wheel');
    const NUM_CARDS = 27;
    const RADIUS = 2000; // Huge radius to create a smooth arch
    const ANGLE_STEP = 360 / NUM_CARDS;

    // Interaction variables declared early at the top of lexical scope to prevent TDZ ReferenceErrors
    let currentRotation = 0;
    let isDragging = false;
    let hasDragged = false;
    
    // Mouse tracking variables
    let startX = 0;
    let startY = 0;
    let startDragX = 0;
    let startDragY = 0;

    // Mobile touch tracking variables
    let touchStartX = 0;
    let touchStartY = 0;
    let touchStartDragX = 0;
    let touchStartDragY = 0;

    // 9 unique project data sets
    const projects = [
        { theme: 'theme-dark', label: 'MERN Stack', title: 'Airmax', color: '#FF6B00', link: './projects/airmax/index.html' },
        { theme: 'theme-orange', label: '3D WebGL', title: 'Earth<br>Project', color: '#131313', link: './projects/earth/index.html' },
        { theme: 'theme-light', label: 'Next.js App', title: 'Drinks<br>E-Commerce', color: '#131313', link: './projects/drinks/index.html' },
        { theme: 'theme-orange', label: 'GSAP Safari', title: 'Elephant<br>Queen', color: '#131313', link: './projects/elephant/index.html' },
        { theme: 'theme-dark', label: 'GSAP Cinema', title: 'Panther<br>Showcase', color: '#FF6B00', link: './projects/panther/index.html' },
        { theme: 'theme-light', label: 'Frame Scroll', title: 'Camera<br>Concept', color: '#131313', link: './projects/camera/index.html' },
        { theme: 'theme-orange', label: 'React AI App', title: 'Lumina<br>Books', color: '#131313', link: './projects/lumina-books/index.html' },
        { theme: 'theme-dark', label: 'React Travel', title: 'Wanderlust<br>AI', color: '#E5E2E1', link: './projects/wanderlust-ai/index.html' },
        { theme: 'theme-orange', label: 'Luxury Brand', title: 'Atelier<br>Tote', color: '#131313', link: './projects/bag/index.html' },
    ];

    // Generate Cards
    for (let i = 0; i < NUM_CARDS; i++) {
        const p = projects[i % projects.length];
        const angle = i * ANGLE_STEP;

        const card = document.createElement('div');
        card.className = `card ${p.theme}`;

        // Positioning: rotate then translate outwards to put cards on the edge of the huge circle.
        card.style.transform = `rotate(${angle}deg) translateY(-${RADIUS}px)`;

        card.innerHTML = `
            <div class="card-inner">
                <div class="parallax-bg" style="background-color: ${p.theme === 'theme-light' ? '#fff' : '#000'}; opacity: 0.05;"></div>
                <div class="shine-overlay"></div>
                <div class="card-content">
                    <div class="card-label" style="color: ${p.color}">${p.label}</div>
                    <h2 class="card-title">${p.title}</h2>
                    <div class="sticker" style="top: 50%; right: -20px; background: ${p.color}; color: ${p.theme === 'theme-orange' ? '#fff' : '#000'}">↗</div>
                </div>
            </div>
        `;

        // Click listener: ignores click-through navigation if the user was actively dragging
        if (p.link) {
            card.style.cursor = 'pointer';
            card.addEventListener('click', (e) => {
                if (hasDragged) {
                    e.preventDefault();
                    e.stopPropagation();
                    return;
                }
                window.location.href = p.link;
            });
        }

        wheel.appendChild(card);
    }

    const updateWheel = (delta) => {
        currentRotation += delta;
        if (typeof gsap !== 'undefined') {
            gsap.to(wheel, {
                rotation: currentRotation,
                duration: 0.8,
                ease: "power2.out",
                overwrite: "auto"
            });
        } else {
            wheel.style.transform = `rotate(${currentRotation}deg)`;
        }
    };

    // Mouse Wheel / Trackpad side-scroll
    window.addEventListener("wheel", (e) => {
        const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        updateWheel(delta * -0.1);
    });

    // Mouse Dragging
    window.addEventListener("mousedown", (e) => {
        isDragging = true;
        hasDragged = false;
        startX = e.clientX;
        startY = e.clientY;
        startDragX = e.clientX;
        startDragY = e.clientY;
        document.body.style.cursor = 'grabbing';
    });

    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - startX;
        
        // Mathematically precise total drag distance check to prevent accidental page hops on slight hand jitter
        const totalDist = Math.sqrt(Math.pow(e.clientX - startDragX, 2) + Math.pow(e.clientY - startDragY, 2));
        if (totalDist > 8) {
            hasDragged = true;
        }
        
        startX = e.clientX;
        startY = e.clientY;
        updateWheel(deltaX * 0.2); // Spins the wheel based on pointer movement
    });

    window.addEventListener("mouseup", () => {
        isDragging = false;
        document.body.style.cursor = 'default';
    });

    window.addEventListener("mouseleave", () => {
        isDragging = false;
        document.body.style.cursor = 'default';
    });

    // Touch Dragging (Mobile UI support)
    window.addEventListener("touchstart", (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchStartDragX = e.touches[0].clientX;
        touchStartDragY = e.touches[0].clientY;
        hasDragged = false;
    });

    window.addEventListener("touchmove", (e) => {
        const touchCurrentX = e.touches[0].clientX;
        const touchCurrentY = e.touches[0].clientY;
        const deltaX = touchCurrentX - touchStartX;
        
        // Touch distance check
        const totalDist = Math.sqrt(Math.pow(touchCurrentX - touchStartDragX, 2) + Math.pow(touchCurrentY - touchStartDragY, 2));
        if (totalDist > 8) {
            hasDragged = true;
        }
        
        touchStartX = touchCurrentX;
        touchStartY = touchCurrentY;
        updateWheel(deltaX * 0.2);
    });

    // Inner Parallax / Jitter & GSAP Hover Effects (Premium Apple 3D Bubble Tilt Parallax)
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, i) => {
        const inner = card.querySelector('.card-inner');
        const sticker = card.querySelector('.sticker');
        const bg = card.querySelector('.parallax-bg');
        const content = card.querySelector('.card-content');
        const shine = card.querySelector('.shine-overlay');

        // Continuous subtle float (Jitter) for aesthetic realism
        if (typeof gsap !== 'undefined') {
            gsap.to(sticker, {
                y: "random(-10, 10)",
                x: "random(-8, 8)",
                duration: "random(1.8, 3.5)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });
        }

        // High-performance dynamic 3D tilt tracking
        card.addEventListener('mousemove', (e) => {
            if (typeof gsap === 'undefined' || !inner) return;

            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const pctX = (x / rect.width) - 0.5; // -0.5 to 0.5
            const pctY = (y / rect.height) - 0.5; // -0.5 to 0.5

            // Tilt values (Max 14 deg rotation for realistic mechanical float)
            const rotateX = -pctY * 14;
            const rotateY = pctX * 14;

            // Shine gradient tracking percentages
            const shineX = (x / rect.width) * 100;
            const shineY = (y / rect.height) * 100;

            // 1. Tilt card body in 3D perspective and swell significantly (Bubble Cushion scale)
            gsap.to(inner, {
                rotationX: rotateX,
                rotationY: rotateY,
                scale: 1.10,
                transformPerspective: 1200,
                ease: "power2.out",
                duration: 0.25,
                overwrite: "auto"
            });

            // 2. Parallax: shift background image opposite to cursor tilt for depth
            gsap.to(bg, {
                x: -pctX * 20,
                y: -pctY * 20,
                scale: 1.1,
                opacity: 0.15,
                ease: "power2.out",
                duration: 0.25,
                overwrite: "auto"
            });

            // 3. Parallax: push text block slightly forward on Z-axis
            gsap.to(content, {
                x: pctX * 12,
                y: pctY * 12,
                z: 30,
                ease: "power2.out",
                duration: 0.25,
                overwrite: "auto"
            });

            // 4. Parallax: pop the sticker even higher into 3D space
            gsap.to(sticker, {
                x: pctX * 26,
                y: pctY * 26,
                z: 60,
                ease: "power2.out",
                duration: 0.25,
                overwrite: "auto"
            });

            // 5. Specular highlight: update the shine overlay position
            if (shine) {
                gsap.to(shine, {
                    opacity: 1,
                    background: `radial-gradient(circle at ${shineX}% ${shineY}%, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0) 65%)`,
                    duration: 0.15,
                    overwrite: "auto"
                });
            }
        });

        // Cushion release bounce when pointer exits the bounds
        card.addEventListener('mouseleave', () => {
            if (typeof gsap === 'undefined' || !inner) return;

            // Spring return with more dynamic rebound ease (rubber band physics)
            gsap.to(inner, {
                rotationX: 0,
                rotationY: 0,
                scale: 1,
                ease: "back.out(1.6)",
                duration: 0.75,
                overwrite: "auto"
            });

            gsap.to(bg, {
                x: 0,
                y: 0,
                scale: 1,
                opacity: 0.05,
                ease: "power2.out",
                duration: 0.6,
                overwrite: "auto"
            });

            gsap.to(content, {
                x: 0,
                y: 0,
                z: 0,
                ease: "power2.out",
                duration: 0.6,
                overwrite: "auto"
            });

            gsap.to(sticker, {
                x: 0,
                y: 0,
                z: 0,
                ease: "power2.out",
                duration: 0.6,
                overwrite: "auto"
            });

            if (shine) {
                gsap.to(shine, {
                    opacity: 0,
                    duration: 0.5,
                    overwrite: "auto"
                });
            }
        });
    });
});
