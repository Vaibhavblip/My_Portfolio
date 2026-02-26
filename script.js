document.addEventListener('DOMContentLoaded', function() {
    // Typing effect for the tagline
    const typedTextSpan = document.querySelector(".typed-text");
    const cursorSpan = document.querySelector(".cursor");
    
    const textArray = ["Software Developer", "Web Developer", "Java Developer", "Problem Solver"];
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000; // Delay between current and next text
    let textArrayIndex = 0;
    let charIndex = 0;
    
    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } 
        else {
            cursorSpan.classList.remove("typing");
            setTimeout(erase, newTextDelay);
        }
    }
    
    function erase() {
        if (charIndex > 0) {
            if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex-1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } 
        else {
            cursorSpan.classList.remove("typing");
            textArrayIndex++;
            if(textArrayIndex>=textArray.length) textArrayIndex=0;
            setTimeout(type, typingDelay + 1100);
        }
    }
    
    if(textArray.length) setTimeout(type, newTextDelay + 250);
    
    // Navigation functionality
    const navBtns = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Theme toggle functionality
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    
    // Check for saved theme preference or use preferred color scheme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    } else if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
    } else {
        // If no saved preference, check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.body.classList.add('dark-theme');
        }
    }
    
    // Update the cursor color based on theme
    function updateCursorColor() {
        if (document.body.classList.contains('dark-theme')) {
            cursorSpan.style.backgroundColor = '#e6e6e6'; // Light color for dark theme
        } else {
            cursorSpan.style.backgroundColor = '#333'; // Dark color for light theme
        }
    }
    
    // Call initially
    updateCursorColor();
    
    // Toggle theme when button is clicked
    themeToggleBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        
        // Save preference to localStorage
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
        
        // Update cursor color when theme changes
        updateCursorColor();
    });
    
    // First completely hide ALL sections on initial load
    sections.forEach(section => {
        section.style.display = 'none';
        section.classList.remove('active');
        // Set data-active attribute to false for all sections
        section.setAttribute('data-active', 'false');
    });
    
    // Then explicitly show ONLY the home section
    const homeSection = document.getElementById('home');
    if (homeSection) {
        homeSection.style.display = 'flex';
        homeSection.classList.add('active');
        // Set data-active attribute to true for home
        homeSection.setAttribute('data-active', 'true');
    }
    
    // Ensure home button is active initially
    navBtns.forEach(btn => {
        if (btn.getAttribute('data-section') === 'home') {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Section navigation - using data-page attributes for complete isolation
    navBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            
            // Update active button
            navBtns.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // FULLY HIDE ALL SECTIONS - no exceptions
            sections.forEach(section => {
                // Remove all display styles
                section.style.display = 'none';
                // Remove active class
                section.classList.remove('active');
            });
            
            // Only after all sections are hidden, show the target section
            const activeSection = document.getElementById(targetSection);
            if (activeSection) {
                if (targetSection === 'home') {
                    activeSection.style.display = 'flex';  // Home should be flex
                } else {
                    activeSection.style.display = 'block'; // Others can be block
                }
                
                // Add active class
                activeSection.classList.add('active');
                
                // Set data page to active for additional layer of separation
                document.querySelectorAll('[data-page]').forEach(page => {
                    if (page.getAttribute('data-page') === targetSection) {
                        page.setAttribute('data-active', 'true');
                    } else {
                        page.setAttribute('data-active', 'false');
                    }
                });
                
                // Scroll to top
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }
            
            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
            
            // Create particles when the Projects section becomes active
            if (targetSection === 'projects') {
                setTimeout(createParticles, 100);
            }
        });
    });
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });
    
    // Contact Modal functionality
    const contactBtn = document.getElementById('contact-btn');
    const contactModal = document.getElementById('contact-modal');
    const closeContact = document.getElementById('close-contact');
    
    if (contactBtn && contactModal && closeContact) {
        contactBtn.addEventListener('click', function() {
            contactModal.style.display = 'flex';
        });
        
        closeContact.addEventListener('click', function() {
            contactModal.style.display = 'none';
        });
        
        window.addEventListener('click', function(e) {
            if (e.target === contactModal) {
                contactModal.style.display = 'none';
            }
        });
        
        // Contact form submission
        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                // Get form values
                const name = document.getElementById('name').value;
                const email = document.getElementById('email').value;
                const message = document.getElementById('message').value;
                
                // Here you would normally send the form data to a server
                // For demo purposes, we'll just show a success message
                alert(`Thank you, ${name}! Your message has been sent.`);
                
                // Reset the form
                contactForm.reset();
                
                // Close the modal after submission
                contactModal.style.display = 'none';
            });
        }
    }
    
    // Certificate Modal
    const certificateCards = document.querySelectorAll('.certificate-card');
    const certificateModal = document.getElementById('certificate-modal');
    const modalCertificateTitle = document.getElementById('modal-certificate-title');
    const modalCertificateImg = document.getElementById('modal-certificate-img');
    const modalCertificateDate = document.getElementById('modal-certificate-date');
    const closeModal = document.querySelector('#certificate-modal .close-modal');
    
    certificateCards.forEach(card => {
        const viewBtn = card.querySelector('.view-certificate');
        if (viewBtn) {
            viewBtn.addEventListener('click', function() {
                const certificateName = card.getAttribute('data-certificate');
                const certificateDate = card.getAttribute('data-date');
                const certificateImage = card.getAttribute('data-image');
                
                modalCertificateTitle.textContent = certificateName;
                modalCertificateDate.textContent = `Date: ${certificateDate}`;
                
                // Set the image source if available
                if (certificateImage) {
                    modalCertificateImg.src = certificateImage;
                    modalCertificateImg.style.display = 'block';
                } else {
                    modalCertificateImg.style.display = 'none';
                }
                
                certificateModal.style.display = 'flex';
            });
        }
    });
    
    // Close modal when clicking on the close button
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            certificateModal.style.display = 'none';
            // Clear the image source when closing the modal
            modalCertificateImg.src = '';
        });
    }
    
    // Close modal when clicking outside of it
    window.addEventListener('click', function(event) {
        if (event.target === certificateModal) {
            certificateModal.style.display = 'none';
        }
    });
    
    // Certificate upload functionality
    const certificateUploadInput = document.getElementById('certificate-upload-input');
    const certificatesContainer = document.querySelector('.certificates-container');
    
    certificateUploadInput.addEventListener('change', function(e) {
        if (this.files && this.files[0]) {
            const file = this.files[0];
            const reader = new FileReader();
            
            reader.onload = function(e) {
                // Create a new certificate card
                const currentDate = new Date().toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'short'
                });
                
                const newCard = document.createElement('div');
                newCard.className = 'certificate-card';
                newCard.setAttribute('data-certificate', file.name.replace(/\.[^/.]+$/, ""));
                newCard.setAttribute('data-date', currentDate);
                
                newCard.innerHTML = `
                    <div class="certificate-inner">
                        <div class="certificate-front">
                            <div class="certificate-icon"><i class="fas fa-certificate"></i></div>
                            <h3>${file.name.replace(/\.[^/.]+$/, "")}</h3>
                            <p>Uploaded Certificate</p>
                            <span class="certificate-date">${currentDate}</span>
                        </div>
                        <div class="certificate-back">
                            <div class="certificate-details">
                                <h3>${file.name.replace(/\.[^/.]+$/, "")}</h3>
                                <p>Date: ${currentDate}</p>
                                <button class="view-certificate">View Certificate</button>
                            </div>
                        </div>
                    </div>
                `;
                
                // Add the card before the upload button
                const uploadCard = document.querySelector('.certificate-upload');
                certificatesContainer.insertBefore(newCard, uploadCard);
                
                // Add event listener to the new view button
                const viewBtn = newCard.querySelector('.view-certificate');
                viewBtn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    
                    modalTitle.textContent = file.name.replace(/\.[^/.]+$/, "");
                    modalDate.textContent = `Uploaded: ${currentDate}`;
                    modalImg.src = e.target.result; // The loaded file
                    
                    modal.style.display = 'flex';
                });
            }
            
            reader.readAsDataURL(file);
            this.value = ''; // Reset the input
        }
    });

    // Scroll to Top Button
    const scrollToTopBtn = document.getElementById('scroll-to-top');

    // Show the button when user scrolls down 300px from the top
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('visible');
        } else {
            scrollToTopBtn.classList.remove('visible');
        }
    });

    // Scroll to top when button is clicked
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Add particle effect to the Projects section
    function createParticles() {
        const projectsSection = document.getElementById('projects');
        const particlesContainer = projectsSection.querySelector('.particles-container');
        
        if (!particlesContainer) return;
        
        // Clear existing particles
        particlesContainer.innerHTML = '';
        
        // Create particles
        const numberOfParticles = window.innerWidth < 768 ? 20 : 40;
        
        for (let i = 0; i < numberOfParticles; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            // Random size between 2-6px
            const size = Math.random() * 4 + 2;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Random position
            particle.style.left = `${Math.random() * 100}%`;
            particle.style.top = `${Math.random() * 100}%`;
            
            // Random opacity
            particle.style.opacity = Math.random() * 0.5 + 0.1;
            
            // Random animation duration between 10-30s
            const duration = Math.random() * 20 + 10;
            particle.style.animationDuration = `${duration}s`;
            
            // Random delay
            particle.style.animationDelay = `${Math.random() * 5}s`;
            
            particlesContainer.appendChild(particle);
        }
    }

    // Recreate particles on window resize
    window.addEventListener('resize', function() {
        const projectsSection = document.getElementById('projects');
        if (projectsSection && projectsSection.classList.contains('active')) {
            createParticles();
        }
    });
}); 