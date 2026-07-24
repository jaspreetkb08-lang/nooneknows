// Get all the background divs
var backgrounds = document.querySelectorAll('.background');
// Get the slider and the images
const slider = document.querySelector('.slider-images');
const images = Array.from(slider.children);

// Set the initial image index
let imageIndex = 0;

// Update the slider
function updateSlider() {
  // Remove the 'active', 'previous', 'next', and 'inactive' classes from all images
  images.forEach(image => {
    image.classList.remove('active', 'previous', 'next', 'inactive');
  });

  // Add the 'active' class to the current image
  images[imageIndex].classList.add('active');

  // Add the 'previous' class to the image before the current one
  if (imageIndex - 1 >= 0) {
    images[imageIndex - 1].classList.add('previous');
  } else {
    images[images.length - 1].classList.add('previous');
  }

  // Add the 'next' class to the image after the current one
  if (imageIndex + 1 < images.length) {
    images[imageIndex + 1].classList.add('next');
  } else {
    images[0].classList.add('next');
  }

  // Add the 'inactive' class to the other images
  images.forEach((image, index) => {
    if (index !== imageIndex && 
        index !== (imageIndex - 1 + images.length) % images.length && 
        index !== (imageIndex + 1) % images.length) {
      image.classList.add('inactive');
    }
  });

  backgrounds.forEach((background) => {
    background.style.opacity = 0;
  });

  if (images[imageIndex].classList.contains('active')) {
    backgrounds[imageIndex].style.opacity = 1;
  }
}

// Setup initially
updateSlider();

// Handle scroll events
let isScrolling = false;

window.addEventListener('wheel', (e) => {
  if (isScrolling) return;

  if (e.deltaY > 0) {
    // Scroll down -> go to next slide
    imageIndex = (imageIndex + 1) % images.length;
    updateSlider();
  } else if (e.deltaY < 0) {
    // Scroll up -> go to previous slide
    imageIndex = (imageIndex - 1 + images.length) % images.length;
    updateSlider();
  }

  isScrolling = true;
  // Throttle scroll to prevent flying through all slides
  setTimeout(() => {
    isScrolling = false;
  }, 1200); 
}, { passive: false });

// Mobile swipe support
let touchStartY = 0;
let touchEndY = 0;

window.addEventListener('touchstart', e => {
  touchStartY = e.changedTouches[0].screenY;
});

window.addEventListener('touchend', e => {
  touchEndY = e.changedTouches[0].screenY;
  handleSwipe();
});

function handleSwipe() {
  if (isScrolling) return;
  
  if (touchEndY < touchStartY - 50) {
    // Swipe up
    imageIndex = (imageIndex + 1) % images.length;
    updateSlider();
    isScrolling = true;
    setTimeout(() => { isScrolling = false; }, 1200);
  } else if (touchEndY > touchStartY + 50) {
    // Swipe down
    imageIndex = (imageIndex - 1 + images.length) % images.length;
    updateSlider();
    isScrolling = true;
    setTimeout(() => { isScrolling = false; }, 1200);
  }
}
