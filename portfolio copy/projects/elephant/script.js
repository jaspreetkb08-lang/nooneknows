document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const sunContainer = document.querySelector('.orange-sun');
    const darkCircle = document.querySelector('.dark-circle');
    const playBtn = document.querySelector('.play-btn');
    let currentSlide = 0;
    let isAnimating = false;

    // Use a mask to remove black background from the generated images
    // Note: Since we generated black background images, we'll try to display them cleanly.
    
    function goToSlide(nextSlideIndex) {
        if (isAnimating || nextSlideIndex === currentSlide) return;
        isAnimating = true;

        const current = slides[currentSlide];
        const next = slides[nextSlideIndex];
        
        // Prepare next slide
        next.style.visibility = 'visible';
        
        const currentTitle = current.querySelector('.slide-title');
        const currentDesc = current.querySelector('.slide-desc');
        const currentAnimal = current.querySelector('.animal-img');
        const currentRight = current.querySelector('.content-right');
        
        const nextTitle = next.querySelector('.slide-title');
        const nextDesc = next.querySelector('.slide-desc');
        const nextAnimal = next.querySelector('.animal-img');
        const nextRight = next.querySelector('.content-right');
        
        const nextSunColor = next.getAttribute('data-sun-color');
        const nextDarkColor = next.getAttribute('data-dark-color');

        // Disable expensive filters before animating to prevent massive GPU lag
        gsap.set(sunContainer, { boxShadow: "none" });
        gsap.set(currentAnimal, { filter: "none" });
        gsap.set(nextAnimal, { filter: "none" });

        // GSAP Timeline for the "zoom-in transition"
        const tl = gsap.timeline({
            onComplete: () => {
                current.classList.remove('active');
                next.classList.add('active');
                current.style.visibility = 'hidden';
                currentSlide = nextSlideIndex;
                
                // Reset sun scale and restore filters
                gsap.set(sunContainer, { 
                    scale: 1, 
                    boxShadow: `0 -20px 100px ${nextSunColor}66` 
                });
                gsap.set(nextAnimal, { 
                    filter: "drop-shadow(-20px 20px 30px rgba(0,0,0,0.6))" 
                });
                gsap.set(playBtn, { opacity: 1, scale: 1 });

                // Cooldown to prevent trackpad inertia skipping
                setTimeout(() => {
                    isAnimating = false;
                }, 500);
            }
        });

        // 1. Scale the sun up dramatically and change colors
        tl.to(sunContainer, {
            scale: 25,
            backgroundColor: nextSunColor,
            duration: 1.5,
            ease: "expo.inOut"
        }, 0);
        
        tl.to(darkCircle, {
            backgroundColor: nextDarkColor,
            duration: 1.5,
            ease: "expo.inOut"
        }, 0);

        tl.to(playBtn, {
            scale: 2,
            opacity: 0,
            duration: 0.8,
            ease: "expo.in"
        }, 0);

        // 2. Animate out current slide elements
        tl.to([currentTitle, currentDesc, currentRight], {
            opacity: 0,
            x: -50,
            duration: 0.8,
            ease: "power2.in",
            stagger: 0.1
        }, 0);

        // The current animal zooms WAY IN to the camera and fades
        tl.to(currentAnimal, {
            scale: 4,
            opacity: 0,
            duration: 1.2,
            ease: "expo.in"
        }, 0);

        // 3. Animate in next slide elements
        // Start them hidden/small
        gsap.set([nextTitle, nextDesc, nextRight], { opacity: 0, x: 50 });
        gsap.set(nextAnimal, { scale: 0, opacity: 0 });

        tl.to([nextTitle, nextDesc, nextRight], {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.1
        }, 0.8);

        // The new animal emerges from the center of the sun
        tl.to(nextAnimal, {
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "expo.out"
        }, 0.6);
    }

    // Add scroll listener for slides
    let scrollAccumulator = 0;
    window.addEventListener('wheel', (e) => {
        if (isAnimating) return;
        
        // Trackpad scroll delta threshold to avoid accidental tiny scrolls
        if (Math.abs(e.deltaY) > 20) {
            if (e.deltaY > 0) {
                // Scroll down -> next slide
                let nextIndex = (currentSlide + 1) % slides.length;
                goToSlide(nextIndex);
            } else if (e.deltaY < 0) {
                // Scroll up -> prev slide
                let prevIndex = (currentSlide - 1 + slides.length) % slides.length;
                goToSlide(prevIndex);
            }
        }
    });

    // To allow clicking "all episodes" or similar to cycle
    document.querySelector('.all-episodes').addEventListener('click', () => {
        let nextIndex = (currentSlide + 1) % slides.length;
        goToSlide(nextIndex);
    });
});
