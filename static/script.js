document.addEventListener('DOMContentLoaded', () => {
    // 1. Password Visibility Toggle
    const togglePassIcons = document.querySelectorAll('.toggle-password');
    togglePassIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            const passwordInput = icon.previousElementSibling;
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });

    // 2. Dynamic Password Strength Meter
    const passwordInput = document.getElementById('reg-password');
    const strengthBar = document.getElementById('strength-bar');

    if (passwordInput && strengthBar) {
        passwordInput.addEventListener('input', () => {
            const val = passwordInput.value;
            let score = 0;

            if (val.length >= 8) score++;
            if (/[A-Z]/.test(val)) score++;
            if (/[0-9]/.test(val)) score++;
            if (/[^A-Za-z0-9]/.test(val)) score++;

            // Update UI based on rules score
            if (val.length === 0) {
                strengthBar.style.width = '0%';
                strengthBar.style.backgroundColor = 'transparent';
            } else if (score <= 1) {
                strengthBar.style.width = '25%';
                strengthBar.style.backgroundColor = '#ef4444'; // Weak
            } else if (score === 2) {
                strengthBar.style.width = '50%';
                strengthBar.style.backgroundColor = '#f59e0b'; // Medium
            } else if (score === 3) {
                strengthBar.style.width = '75%';
                strengthBar.style.backgroundColor = '#3b82f6'; // Strong
            } else if (score === 4) {
                strengthBar.style.width = '100%';
                strengthBar.style.backgroundColor = '#10b981'; // Very Secure
            }
        });
    }
});