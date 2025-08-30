// Hero Section

  // Initialize Swiper with pagination
  var swiper = new Swiper('#hero-swiper', {
    loop: true, // Enable infinite loop
    autoplay: {
      delay: 5000, // Time interval between slides (in ms)
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true, // Makes the bullets clickable
      type: 'bullets', // Ensures bullet pagination
    },
    effect: 'fade', // Optional: Add a fade effect between slides
  });

// Hero Section End

var swiper = new Swiper(".swiper", {
  slidesPerView: 4,
  spaceBetween: 10,
  loop: true,
  autoplay: {
    delay: 2000, // time in milliseconds between transitions
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    320: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    480: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
  },
});


// Testimonial 
var swiper = new Swiper(".testimonial-swiper .swiper", {
  slidesPerView: 4,
  spaceBetween: 10,
  pagination: {
    el: ".swiper-pagination-bullets",
    clickable: true,
  },

  
  autoplay: {
    delay: 2000, // time in milliseconds between transitions
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    320: {
      slidesPerView: 7,
      spaceBetween: 10,
    },
    480: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    640: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
  },
});


// Clients 
var swiper = new Swiper(".clients-swiper .swiper", {
  slidesPerView: 7,
  spaceBetween: 5,
  pagination: {
    el: ".swiper-pagination-bullets",
    clickable: true,
  },

  
  autoplay: {
    delay: 2000, // time in milliseconds between transitions
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    320: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    480: {
      slidesPerView: 2,
      spaceBetween: 10,
    },
    640: {
      slidesPerView: 3,
      spaceBetween: 15,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1200: {
      slidesPerView: 7,
      spaceBetween: 20,
    },
  },
});





