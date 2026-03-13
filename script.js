// Sticky Navigation
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < triggerBottom) {
            element.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load to show elements in viewport
window.addEventListener('load', revealOnScroll);

// Smooth Scroll for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Simple Testimonial Carousel (if we had multiple)
// For now it's static as requested, but we could add auto-fade logic here.
const testimonials = [
    {
        text: '"The quality of the L-shape sofa we ordered is exceptional. The fabric feels premium and it\'s extremely comfortable. Delivered right on time in Puttur."',
        author: '— Rajesh K., Mangalore'
    },
    {
        text: '"Fantastic experience! We customized our sectional sofa and the results are better than we imagined. Highly recommend STUQO LIVIN for factory direct pricing."',
        author: '— Priya S., Bangalore'
    }
];

let currentTestimonial = 0;
const testimonialText = document.querySelector('.testimonial-item p');
const testimonialAuthor = document.querySelector('.testimonial-item .hero-tagline');

if (testimonialText && testimonialAuthor) {
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        
        // Add a small fade effect
        testimonialText.style.opacity = 0;
        testimonialAuthor.style.opacity = 0;
        
        setTimeout(() => {
            testimonialText.textContent = testimonials[currentTestimonial].text;
            testimonialAuthor.textContent = testimonials[currentTestimonial].author;
            testimonialText.style.opacity = 1;
            testimonialAuthor.style.opacity = 1;
        }, 500);
    }, 5000);
}
// Mobile Menu Toggle
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (mobileMenu && navLinks) {
    mobileMenu.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        // Toggle icon between bars and times
        const icon = mobileMenu.querySelector('i');
        if (icon.classList.contains('fa-bars')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = mobileMenu.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });
}
