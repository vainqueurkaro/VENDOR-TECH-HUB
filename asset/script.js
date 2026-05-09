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

// AUTHENTICATION - LOGIN & REGISTER

// Register Form Handler
const registerForms = document.querySelectorAll('form');
registerForms.forEach(form => {
  if(form.closest('.card') && form.querySelector('input[type="text"]')) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const inputs = form.querySelectorAll('input');
      const name = inputs[0].value.trim();
      const email = inputs[1].value.trim();
      const password = inputs[2].value.trim();

      if(!name || !email || !password) {
        alert('All fields required');
        return;
      }

      if(password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
      }

      try {
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, email, password })
        });

        const data = await response.json();
        
        if(data.success) {
          alert(data.message);
          form.reset();
          // Redirect to login section
          document.querySelector('a[href="#login"]').click();
        } else {
          alert(data.message || 'Registration failed');
        }
      } catch(error) {
        console.error('Register error:', error);
        alert('Registration error. Please try again.');
      }
    });
  }
});

// Login Form Handler
registerForms.forEach(form => {
  const inputs = form.querySelectorAll('input');
  if(inputs.length === 2 && inputs[0].type === 'email') {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const email = inputs[0].value.trim();
      const password = inputs[1].value.trim();

      if(!email || !password) {
        alert('Email and password required');
        return;
      }

      try {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        
        if(data.success) {
          alert(data.message);
          form.reset();
          localStorage.setItem('user', JSON.stringify(data.user));
          // Redirect to courses
          document.querySelector('a[href="#courses"]').click();
        } else {
          alert(data.message || 'Login failed');
        }
      } catch(error) {
        console.error('Login error:', error);
        alert('Login error. Please try again.');
      }
    });
  }
});

// Check authentication status on page load
window.addEventListener('load', async () => {
  try {
    const response = await fetch('/api/auth/check');
    const data = await response.json();
    
    if(data.authenticated) {
      localStorage.setItem('user', JSON.stringify({ email: data.email }));
      console.log('User authenticated:', data.email);
    }
  } catch(error) {
    console.error('Auth check error:', error);
  }
});
