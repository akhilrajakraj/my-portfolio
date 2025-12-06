document.addEventListener('DOMContentLoaded', () => {
    
    // 1. TOAST NOTIFICATION SYSTEM
    const ui = {
        showToast(message, type = 'success') {
            const toast = document.createElement('div');
            toast.textContent = message;
            Object.assign(toast.style, {
                position: 'fixed',
                bottom: '20px',
                right: '20px',
                padding: '12px 24px',
                backgroundColor: type === 'success' ? '#38bdf8' : '#ef4444',
                color: type === 'success' ? '#0f172a' : 'white', // Dark text on blue
                borderRadius: '8px',
                fontWeight: '600',
                zIndex: '9999',
                opacity: '0',
                transform: 'translateY(20px)',
                transition: 'all 0.3s ease'
            });

            document.body.appendChild(toast);
            requestAnimationFrame(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateY(0)';
            });
            setTimeout(() => toast.remove(), 3000);
        }
    };

    // 2. CONTACT FORM HANDLER
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('submit-btn');
            const originalText = btn.innerText;
            
            btn.innerText = "Sending...";
            btn.disabled = true;
            btn.style.opacity = "0.7";

            // Simulate network request
            await new Promise(r => setTimeout(r, 1500));

            ui.showToast("Message sent! I'll get back to you soon.");
            form.reset();
            
            btn.innerText = "Message Sent";
            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
                btn.style.opacity = "1";
            }, 3000);
        });
    }

    // 3. STICKY HEADER EFFECT
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            header.style.background = 'rgba(15, 23, 42, 0.95)';
            header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        } else {
            header.style.background = 'rgba(15, 23, 42, 0.8)';
            header.style.boxShadow = 'none';
        }
    });
});