let players = [];
let isMuted = true;
let currentModalTitle = '';
let currentModalText = '';
let currentModalImg = '';

let activeSectionIndex = 0;

// Load YouTube Iframe API dynamically
const tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

function openModal() {
    const modal = document.getElementById('aboutModal');
    document.getElementById('modal-title').textContent = currentModalTitle;
    document.getElementById('modal-text').textContent = currentModalText;
    document.getElementById('modal-img').src = currentModalImg;
    modal.style.display = 'block';
}

function closeModal() {
    document.getElementById('aboutModal').style.display = 'none';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('aboutModal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// This function is automatically called by the YouTube Iframe API when it loads
function onYouTubeIframeAPIReady() {
    const sections = document.querySelectorAll('.movie-section');
    
    sections.forEach((section, index) => {
        const videoId = section.getAttribute('data-video-id');
        
        const player = new YT.Player(`player-${index}`, {
            videoId: videoId,
            playerVars: {
                'autoplay': 0, // We will control autoplay with IntersectionObserver
                'controls': 0,
                'showinfo': 0,
                'rel': 0,
                'loop': 1,
                'playlist': videoId, // Required for loop to work
                'modestbranding': 1,
                'mute': 1
            },
            events: {
                'onReady': onPlayerReady
            }
        });
        
        players.push({ player: player, id: `player-${index}` });
    });
}

function onPlayerReady(event) {
    // Player is ready. Mute it by default.
    event.target.mute();
    
    // Play immediately if this is the currently active section
    try {
        const iframeId = event.target.getIframe().id;
        const index = parseInt(iframeId.split('-')[1]);
        if (index === activeSectionIndex) {
            event.target.playVideo();
        }
    } catch (e) {
        console.error(e);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Setup Intersection Observer to play video when section is in view
    const observerOptions = {
        root: document.querySelector('.scroll-container'),
        threshold: 0.5 // Trigger when 50% of the section is visible
    };

    const dots = document.querySelectorAll('.dot');
    const scrollContainer = document.querySelector('.scroll-container');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const sectionIndex = entry.target.id.split('-')[1];
            const playerObj = players[sectionIndex];
            
            if (entry.isIntersecting) {
                activeSectionIndex = parseInt(sectionIndex);
                
                // Update dots
                dots.forEach(dot => dot.classList.remove('active'));
                dots[sectionIndex].classList.add('active');
                
                // Update Dynamic About Link
                const aboutText = entry.target.getAttribute('data-about');
                const aboutLink = document.getElementById('dynamic-about');
                if (aboutLink && aboutText) {
                    aboutLink.textContent = aboutText;
                }

                // Set modal data for this section
                currentModalTitle = entry.target.getAttribute('data-modal-title');
                currentModalText = entry.target.getAttribute('data-modal-text');
                currentModalImg = entry.target.getAttribute('data-modal-img');
                // Play video if player is ready
                if (playerObj && playerObj.player && typeof playerObj.player.playVideo === 'function') {
                    playerObj.player.playVideo();
                }
            } else {
                // Pause video when out of view
                if (playerObj && playerObj.player && typeof playerObj.player.pauseVideo === 'function') {
                    playerObj.player.pauseVideo();
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.movie-section').forEach(section => {
        observer.observe(section);
    });

    // Handle dot navigation click
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const index = dot.getAttribute('data-index');
            const section = document.getElementById(`section-${index}`);
            // Smooth scroll to the section
            scrollContainer.scrollTo({
                top: section.offsetTop,
                behavior: 'smooth'
            });
        });
    });

    // Handle mute toggle
    const muteBtn = document.getElementById('muteToggle');
    const muteIcon = muteBtn.querySelector('i');

    muteBtn.addEventListener('click', () => {
        isMuted = !isMuted;
        
        players.forEach(p => {
            if (p.player && typeof p.player.isMuted === 'function') {
                if (isMuted) {
                    p.player.mute();
                } else {
                    p.player.unMute();
                }
            }
        });

        if (isMuted) {
            muteIcon.classList.remove('fa-volume-up');
            muteIcon.classList.add('fa-volume-mute');
        } else {
            muteIcon.classList.remove('fa-volume-mute');
            muteIcon.classList.add('fa-volume-up');
        }
    });
});
