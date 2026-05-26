const navMenu = document.getElementById('nav-menu'),
   navToggle = document.getElementById('nav-toggle'),
   navClose = document.getElementById('nav-close'),
   header = document.getElementById('header')

let lastScrollTop = 0

/*===== LOGIKA ANIMASI SCROLL HEADER UNTUK TABLET & DESKTOP =====*/
const handleHeaderScroll = () => {
   let scrollTop = window.scrollY
   
   // Berlaku merata mulai dari layar tablet & desktop (768px ke atas)
   if (window.innerWidth >= 768) {
      if (scrollTop > lastScrollTop && scrollTop > 100) {
         // Sedang scroll ke BAWAH - Sembunyikan header dengan halus
         header.classList.add('scroll-down')
      } else if (scrollTop < lastScrollTop) {
         // Sedang scroll ke ATAS - Munculkan kembali header
         header.classList.remove('scroll-down')
      }
   } else {
      // Reset class jika beralih kembali ke mode mobile HP agar tidak macet
      header.classList.remove('scroll-down')
   }
   
   lastScrollTop = scrollTop
}

window.addEventListener('scroll', handleHeaderScroll)

/*===== MENU POPUP MOBILE: SHOW =====*/
if (navToggle) {
   navToggle.addEventListener('click', () => {
      navMenu.classList.add('show-menu')
   })
}

/*===== MENU POPUP MOBILE: HIDDEN =====*/
if (navClose) {
   navClose.addEventListener('click', () => {
      navMenu.classList.remove('show-menu')
   })
}

/*=============== HAPUS MODAL POPUP JIKA LINK DIKLIK (MOBILE) ===============*/
const navLink = document.querySelectorAll('.nav__link')

const linkAction = () => {
   const navMenu = document.getElementById('nav-menu')
   navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))

/*=============== SWIPER PROJECTS ===============*/
let swiperProjects = new Swiper(".projects__container", {
   loop: true,
   spaceBetween: 24,
   grabCursor: true,

   navigation: {
      nextEl: ".projects .swiper-button-next",
      prevEl: ".projects .swiper-button-prev",
   },

   pagination: {
      el: ".projects .swiper-pagination",
      clickable: true,
   },

   breakpoints: {
      768: {
         slidesPerView: 2,
         spaceBetween: 30,
      },
      1200: {
         slidesPerView: 2,
         spaceBetween: 40,
      },
   },
});

/*=============== SWIPER TESTIMONIAL ===============*/
let swiperTestimonial = new Swiper(".testimonial__container", {
   loop: true,
   grabCursor: true,
   spaceBetween: 48,

   navigation: {
      nextEl: ".testimonial .swiper-button-next",
      prevEl: ".testimonial .swiper-button-prev",
   },
});

/*=============== SERVICES TOUCH HOVER (SMARTPHONE) ===============*/
const serviceCards = document.querySelectorAll('.services__card');

serviceCards.forEach(card => {
   card.addEventListener('touchstart', () => {
      card.classList.add('services__card-hover');
   });

   const removeHover = () => {
      card.classList.remove('services__card-hover');
   };

   card.addEventListener('touchend', removeHover);
   card.addEventListener('touchcancel', removeHover);
});

/*=============== CONTACT FORM EMAILJS ===============*/
const contactForm = document.getElementById('contact-form'),
      contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
   e.preventDefault()

   emailjs.sendForm(
      'service_71n7ena', 
      'template_dib6b5s', 
      '#contact-form',
      'YXoQdgQuIrAIMUsr7' 
   )
   .then(() => {
      
      contactMessage.classList.add('color-blue')
      contactMessage.classList.remove('color-red')
      contactMessage.textContent = 'Message sent ✅'
      contactForm.reset()
      setTimeout(() => {
         contactMessage.textContent = ''
      }, 5000)
   })
   .catch((error) => {
      contactMessage.classList.add('color-red')
      contactMessage.classList.remove('color-blue')
      contactMessage.textContent = 'Message not sent ❌'
      console.log('Error mengirim pesan:', error)
   })
}

if(contactForm) {
   contactForm.addEventListener('submit', sendEmail)
}
/*=============== SHOW / HIDE SCROLL UP BUTTON ===============*/
const scrollUp = () => {
    const scrollUpBtn = document.getElementById('scroll-up')
    if(window.scrollY >= 350) scrollUpBtn.classList.add('show-scroll')
    else scrollUpBtn.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)
scrollUp() 

/*=============== DARK / LIGHT THEME TOGGLE ===============*/
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'

const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line'

if (selectedTheme) {
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedTheme === 'dark' ? 'add' : 'remove'](iconTheme)
  themeButton.classList[selectedTheme === 'dark' ? 'remove' : 'add']('ri-moon-line')
}

if(themeButton) {
   themeButton.addEventListener('click', () => {
       document.body.classList.toggle(darkTheme)
       themeButton.classList.toggle(iconTheme)
       themeButton.classList.toggle('ri-moon-line')
       
       localStorage.setItem('selected-theme', getCurrentTheme())
       localStorage.setItem('selected-icon', getCurrentIcon())
   })
}
/*=============== ANIMASI SCROLL REVEAL (PROFESIONAL) ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,
    delay: 400,
    // reset: true // Pasang true jika ingin animasi selalu berulang setiap kali di-scroll
})

// --- Section HOME ---
sr.reveal(`.home__headline`, { delay: 500 })
sr.reveal(`.home__blob`, { delay: 700, origin: 'bottom' })
sr.reveal(`.home__bio`, { origin: 'left', delay: 900 })
sr.reveal(`.home__stats`, { origin: 'right', delay: 900 })
sr.reveal(`.home__shape-wawes, .home__shape-circle`, { delay: 1000, origin: 'bottom' })

// --- Section JUDUL UTAMA ---
sr.reveal(`.section__title, .section__subtitle`, { delay: 300, interval: 100 })

// --- Section SKILLS ---
sr.reveal(`.skills__title`, { delay: 400 })
// Efek muncul bergantian satu per satu untuk setiap ikon skill (stagger)
sr.reveal(`.skills__data`, { origin: 'bottom', interval: 100, delay: 500 })

// --- Section QUALIFICATION ---
sr.reveal(`.qualification__title`, { delay: 400 })
sr.reveal(`.qualification__content:nth-child(1)`, { origin: 'left', delay: 500 })
sr.reveal(`.qualification__content:nth-child(2)`, { origin: 'right', delay: 600 })

// --- Section SERVICES ---
// Kartu layanan muncul bergantian dari bawah
sr.reveal(`.services__card`, { origin: 'bottom', interval: 150, delay: 400 })

// --- Section PROJECTS ---
sr.reveal(`.projects__container`, { origin: 'bottom', delay: 400 })

// --- Section TESTIMONIAL ---
sr.reveal(`.testimonial__container`, { origin: 'top', delay: 400 })

// --- Section CONTACT ---
sr.reveal(`.contact__title`, { delay: 300 })
sr.reveal(`.contact__info`, { origin: 'left', delay: 500 })
sr.reveal(`.contact__form`, { origin: 'right', delay: 600 })

// --- FOOTER ---
sr.reveal(`.footer__container`, { origin: 'bottom', delay: 400 })