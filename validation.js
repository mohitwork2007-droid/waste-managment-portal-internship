/* validation.js */
document.addEventListener('DOMContentLoaded', () => {
    // Contact Form Validation
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            
            // Regex patterns
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const phoneRegex = /^[0-9]{10}$/;

            // Clear previous errors
            document.querySelectorAll('.error-message').forEach(el => el.remove());
            const inputs = [name, email, phone, subject, message];
            inputs.forEach(input => {
                if(input) input.style.borderColor = '#e5e7eb';
            });

            function showError(input, msg) {
                isValid = false;
                if (!input) return;
                input.style.borderColor = '#e91e63';
                const error = document.createElement('div');
                error.className = 'error-message';
                error.style.color = '#e91e63';
                error.style.fontSize = '0.85rem';
                error.style.marginTop = '0.25rem';
                error.innerText = msg;
                input.parentNode.appendChild(error);
            }

            // Validations
            if (name && name.value.trim() === '') {
                showError(name, 'Full Name is required');
            }

            if (email) {
                if (email.value.trim() === '') {
                    showError(email, 'Email is required');
                } else if (!emailRegex.test(email.value.trim())) {
                    showError(email, 'Please enter a valid email address');
                }
            }

            if (phone) {
                if (phone.value.trim() === '') {
                    showError(phone, 'Phone number is required');
                } else if (!phoneRegex.test(phone.value.trim())) {
                    showError(phone, 'Please enter a valid 10-digit phone number');
                }
            }

            if (subject && subject.value.trim() === '') {
                showError(subject, 'Subject is required');
            }

            if (message && message.value.trim() === '') {
                showError(message, 'Message is required');
            }

            // Success Popup
            if (isValid) {
                showSuccessPopup('Message Sent Successfully! Our team will contact you shortly.');
                contactForm.reset();
            }
        });
    }

    // Newsletter Validation
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = document.getElementById('newsletter-email');
            const msgBox = document.getElementById('newsletter-message');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (emailInput.value.trim() === '' || !emailRegex.test(emailInput.value.trim())) {
                msgBox.style.color = '#e91e63';
                msgBox.innerText = 'Please enter a valid email address.';
                emailInput.style.borderColor = '#e91e63';
            } else {
                msgBox.style.color = '#16a34a';
                msgBox.innerText = 'Thank you for subscribing!';
                emailInput.style.borderColor = '#e5e7eb';
                newsletterForm.reset();
                setTimeout(() => { msgBox.innerText = ''; }, 4000);
            }
        });
    }

    function showSuccessPopup(message) {
        const overlay = document.createElement('div');
        Object.assign(overlay.style, {
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: '2000'
        });

        const modal = document.createElement('div');
        Object.assign(modal.style, {
            backgroundColor: '#fff',
            padding: '2rem',
            borderRadius: '8px',
            textAlign: 'center',
            maxWidth: '400px',
            width: '90%',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)'
        });

        modal.innerHTML = `
            <div style="font-size: 3rem; color: #16a34a; margin-bottom: 1rem;">&#10004;</div>
            <h3 style="color: #14532d; margin-bottom: 1rem;">Success!</h3>
            <p style="color: #4b5563; margin-bottom: 1.5rem;">${message}</p>
            <button id="close-success" style="background-color: #16a34a; color: white; border: none; padding: 0.75rem 1.5rem; border-radius: 4px; cursor: pointer; font-weight: bold; width: 100%;">Close</button>
        `;

        overlay.appendChild(modal);
        document.body.appendChild(overlay);

        document.getElementById('close-success').addEventListener('click', () => {
            overlay.remove();
        });
    }
});