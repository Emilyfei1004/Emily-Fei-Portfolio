let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");

  if (window.scrollY > lastScrollY) {
    // Scrolling down → hide header
    header.classList.add("hide");
  } else {
    // Scrolling up → show header
    header.classList.remove("hide");
  }

  lastScrollY = window.scrollY;
});

// Photo toggle functionality
const heroPhoto = document.querySelector("#heroPhoto");
const photoToggle = document.querySelector("#photoToggle");

if (heroPhoto && photoToggle) {
  const photos = [
    { 
      src: "images/mee.jpg",  
      srcset: "images/mee.jpg 1x, images/mee@2x.jpg 2x", 
      alt: "Portrait photo of Emily by a brick wall" 
    },
    { 
      src: "images/me.jpg",   
      srcset: "images/me.jpg 1x, images/me@2x.jpg 2x", 
      alt: "Portrait photo of Emily outdoors" 
    },
    { 
      src: "images/meee.jpg", 
      srcset: "images/meee.jpg 1x, images/meee@2x.jpg 2x", 
      alt: "Portrait photo of Emily" 
    }
  ];

  let idx = 0;

  function togglePhoto() {
    idx = (idx + 1) % photos.length;
    heroPhoto.src = photos[idx].src;
    heroPhoto.srcset = photos[idx].srcset;
    heroPhoto.alt = photos[idx].alt;
  }

  photoToggle.addEventListener("click", togglePhoto);
}