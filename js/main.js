document.addEventListener('DOMContentLoaded', () => {



  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    // Navbar glass effect
    if (window.scrollY > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.add('scrolled'); // Force glass effect according to rules
    }

    // Scroll spy for active nav links
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - 200)) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.classList.add('active');
      }
    });
  });

  // Hamburger Menu
  const hamburger = document.querySelector('.hamburger');
  const navLinksContainer = document.querySelector('.nav-links');

  if(hamburger) {
    hamburger.addEventListener('click', () => {
      navLinksContainer.classList.toggle('active');
    });
  }

  // Close menu on link click
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinksContainer.classList.remove('active');
    });
  });

  // Intersection Observer for Fade-in AND Skill bars
  const observerOptions = {
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        
        // Trigger skill bars if it's the skills section
        if(entry.target.id === 'skills') {
          const bars = entry.target.querySelectorAll('.skill-fill');
          bars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
              bar.style.width = width;
            }, 300);
          });
        }
        
        // Optional: stop observing once faded in target
        // observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all sections for fade-in
  document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in-section');
    observer.observe(section);
  });

  // Project Filter Logic
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Remove active from all
      filterBtns.forEach(b => b.classList.remove('active'));
      // Add active to clicked
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        if (filterValue === 'all' || card.getAttribute('data-category').includes(filterValue)) {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
          card.classList.remove('hide');
        } else {
           card.style.opacity = '0';
           card.style.transform = 'scale(0.8)';
           setTimeout(() => {
             card.classList.add('hide');
           }, 300);
        }
      });
    });
  });

});
