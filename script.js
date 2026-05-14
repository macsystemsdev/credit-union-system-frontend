/**
 * SignatureSuite Frontend - Common Utilities
 * Vanilla JavaScript utilities for frontend functionality
 */

// Auto-dismiss flash messages after 7 seconds
document.addEventListener('DOMContentLoaded', function() {
    const flashMessages = document.querySelectorAll('.success-toast, [id*="flash"]');
    
    flashMessages.forEach(function(flash) {
        const closeBtn = flash.querySelector('[id*="close"]');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                flash.remove();
            });
        }
        
        // Auto-remove after 7 seconds
        setTimeout(function() {
            if (flash && flash.parentNode) {
                flash.remove();
            }
        }, 7000);
    });
});

// Search input focus on "/" key press
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        document.addEventListener('keydown', function(e) {
            if (e.key === '/' && document.activeElement !== searchInput) {
                e.preventDefault();
                searchInput.focus();
            }
        });
        
        // Clear on ESC
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && searchInput === document.activeElement) {
                searchInput.value = '';
            }
        });
    }
});

// Form submission confirmation for destructive actions
function confirmAction(message = 'Are you sure? This action cannot be undone.') {
    return confirm(message);
}

// Add loading state to buttons
function setButtonLoading(button, isLoading = true) {
    if (isLoading) {
        button.disabled = true;
        button.dataset.originalText = button.textContent;
        button.textContent = 'Loading...';
    } else {
        button.disabled = false;
        button.textContent = button.dataset.originalText || 'Submit';
    }
}

// Validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Validate password strength
function getPasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    return {
        score: strength,
        label: ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][strength]
    };
}

// Format date for display
function formatDate(date) {
    if (typeof date === 'string') {
        date = new Date(date);
    }
    
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    }).format(date);
}

// Debounce function for search inputs
function debounce(func, wait) {
    let timeout;
    
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Local storage helpers
const storage = {
    set: function(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Failed to save to localStorage:', e);
            return false;
        }
    },
    
    get: function(key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Failed to read from localStorage:', e);
            return null;
        }
    },
    
    remove: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Failed to remove from localStorage:', e);
            return false;
        }
    },
    
    clear: function() {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('Failed to clear localStorage:', e);
            return false;
        }
    }
};

// Export functions for use in other scripts
window.SignatureSuite = {
    confirmAction,
    setButtonLoading,
    isValidEmail,
    getPasswordStrength,
    formatDate,
    debounce,
    storage
};
