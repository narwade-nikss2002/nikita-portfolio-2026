document.querySelectorAll('a.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
  
  // Form submission handler with validation
  const contactForm = document.getElementById('contactForm');
  
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();  
  
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
  
    // Simple validation
    if (name === '' || email === '' || message === '') {
      alert('Please fill in all fields.');
    } else if (!validateEmail(email)) {
      alert('Please enter a valid email address.');
    } else {
      alert('Thank you for your message!');
      contactForm.reset(); 
    }
  });
  
  // Email validation function
  function validateEmail(email) {
    const re = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;
    return re.test(String(email).toLowerCase());
  }

  <script>
      const container = document.getElementById('projects-container');
      const scrollLeft = document.getElementById('scroll-left');
      const scrollRight = document.getElementById('scroll-right');
  
      // Scroll left by a set amount when the left arrow is clicked
      scrollLeft.addEventListener('click', () = {
          container.scrollBy({
              left: -600, 
              behavior: 'smooth'
          })
      })
  
      // Scroll right by a set amount when the right arrow is clicked
      scrollRight.addEventListener('click', () = {
          container.scrollBy({
              left: 600, 
              behavior: 'smooth'
          })
      })
  </script>
  