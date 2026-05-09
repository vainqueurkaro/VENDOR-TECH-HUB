// CHECK AUTHENTICATION ON PAGE LOAD

window.addEventListener('load', () => {
  const user = localStorage.getItem('vendor_user');
  
  if(!user) {
    // User not logged in, redirect to login page
    window.location.href = 'login.html';
    return;
  }

  // User is logged in, show welcome message
  const userData = JSON.parse(user);
  console.log('Welcome:', userData.name);
});

// LOGOUT FUNCTIONALITY

const logoutBtn = document.getElementById('logoutBtn');
if(logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    e.preventDefault();
    
    if(confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('vendor_user');
      window.location.href = 'login.html';
    }
  });
}

// MOBILE MENU

const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// DARK/LIGHT MODE

const toggleBtn = document.querySelector('.toggle-btn');

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');

  if(document.body.classList.contains('light-mode')){
    toggleBtn.classList.replace('fa-moon','fa-sun');
  }else{
    toggleBtn.classList.replace('fa-sun','fa-moon');
  }
});

// FAQ ACCORDION

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

// SCROLL ANIMATION

const fadeElements = document.querySelectorAll('.fade-in');

const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('active');
    }
  });
}, {threshold:0.2});

fadeElements.forEach(el=>{
  observer.observe(el);
});

// BACK TO TOP

const topBtn = document.querySelector('.top-btn');

window.addEventListener('scroll', () => {

  if(window.scrollY > 500){
    topBtn.classList.add('show');
  }else{
    topBtn.classList.remove('show');
  }

});

topBtn.addEventListener('click', () => {
  window.scrollTo({
    top:0,
    behavior:'smooth'
  });
});

// COUNTER

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

  const updateCounter = () => {

    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText;

    const increment = target / 100;

    if(current < target){
      counter.innerText = `${Math.ceil(current + increment)}`;
      setTimeout(updateCounter, 20);
    }else{
      counter.innerText = target;
    }
  };

  updateCounter();

});

// CONTACT FORM VALIDATION

const contactForm = document.getElementById('contactForm');

if(contactForm) {
  contactForm.addEventListener('submit', function(e){

    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if(name.length < 3){
      alert('Please enter a valid name.');
      return;
    }

    if(!email.includes('@')){
      alert('Please enter a valid email.');
      return;
    }

    if(message.length < 10){
      alert('Message is too short.');
      return;
    }

    alert('Message sent successfully!');
    contactForm.reset();

  });
}
