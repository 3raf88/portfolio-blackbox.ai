
// Typing animation document.addEventListener('DOMContentLoaded', function() { const options = { strings: ['Web Developer', 'UI/UX Designer', 'Mobile App Developer', 'Freelancer'], typeSpeed: 100, backSpeed: 60, loop: true };

const typed = new Typed('.typing', options);
});

// Mobile menu toggle const hamburger = document.querySelector('.hamburger'); const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => { navMenu.classList.toggle('active'); });

// Close mobile menu when clicking on a nav item document.querySelectorAll('.nav-menu a').forEach(item => { item.addEventListener('click', () => { navMenu.classList.remove('active'); }); });

// Smooth scrolling for navigation links document.querySelectorAll('a[href^="#"]').forEach(anchor => { anchor.addEventListener('click', function(e) { e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    window.scrollTo({
        top: targetElement.offsetTop - 70,
        behavior: 'smooth'
    });
});
});

// Project filtering const filterButtons = document.querySelectorAll('.filter-btn'); const projectItems = document.querySelectorAll('.project-item');

filterButtons.forEach(button => { button.addEventListener('click', () => { // Remove active class from all buttons filterButtons.forEach(btn => btn.classList.remove('active'));

    // Add active class to clicked button
    button.classList.add('active');
    
    const filterValue = button.getAttribute('data-filter');
    
    projectItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});
});

// Skill bar animation function animateSkillBars() { const progressLines = document.querySelectorAll('.progress-line');

progressLines.forEach(line => {
    const percent = line.getAttribute('data-percent');
    line.style.setProperty('--width', percent);
});
}

// Back to top button const backToTopButton = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => { if (window.pageYOffset > 300) { backToTopButton.classList.add('active'); } else { backToTopButton.classList.remove('active'); }

// Animate skill bars when they come into view
const skillsSection = document.querySelector('.skills');
if (window.pageYOffset > (skillsSection.offsetTop - window.innerHeight + 200)) {
    animateSkillBars();
}
});

// Form submission const contactForm = document.getElementById('contactForm');

if (contactForm) { contactForm.addEventListener('submit', function(e) { e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const formObject = {};
    
    formData.forEach((value, key) => {
        formObject[key] = value;
    });
    
    // Here you would normally send the data to a server
    // For demo purposes, we'll just log it and show a success message
    console.log('Form submitted:', formObject);
    
    // Reset the form
    contactForm.reset();
    
    // Show a success message (you can replace this with your own UI)
    alert('Thank you for your message! I will get back to you soon.');
});
}

// Add active class to nav items on scroll window.addEventListener('scroll', () => { const sections = document.querySelectorAll('section'); const navLinks = document.querySelectorAll('.nav-menu a');

let current = '';

sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.pageYOffset >= (sectionTop - 100)) {
        current = section.getAttribute('id');
    }
});

navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
    }
});