/**
 * Aether Button Component JavaScript
 * Handles button interactions, loading states, and animations
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeButtons();
    setupButtonDemos();
    setupCodeCopying();
    setupSmoothScrolling();
});

/**
 * Initialize all button functionality
 */
function initializeButtons() {
    const buttons = document.querySelectorAll('.btn-aether');
    
    buttons.forEach(button => {
        // Add click ripple effect
        button.addEventListener('click', handleButtonClick);
        
        // Add keyboard support
        button.addEventListener('keydown', handleButtonKeydown);
        
        // Handle loading state
        if (button.classList.contains('loading')) {
            handleLoadingState(button);
        }
        
        // Add special effects
        if (button.classList.contains('sliding')) {
            setupSlidingEffect(button);
        }
        
        if (button.classList.contains('bouncy')) {
            setupBouncyEffect(button);
        }
    });
}

/**
 * Handle button click events
 */
/**
 * Handle button click events
 */
function handleButtonClick(event) {
    const button = event.currentTarget;
    
    // Don't do anything if button is disabled or loading
    if (button.disabled || button.classList.contains('disabled') || button.classList.contains('loading')) {
        event.preventDefault();
        return;
    }
    
    // Create ripple effect
    createRippleEffect(button, event);
    
    // Check if button has data-component attribute for design sidebar
    if (button.hasAttribute('data-component')) {
        event.preventDefault();
        const componentType = button.dataset.component;
        openDesignSidebar(componentType);
        return; // Exit early, don't run demo click
    }
    
    // Demo functionality for showcase buttons (only if no data-component)
    if (button.closest('.buttons-demo')) {
        event.preventDefault();
        handleDemoButtonClick(button);
    }
}

/**
 * Handle keyboard navigation
 */
function handleButtonKeydown(event) {
    const button = event.currentTarget;
    
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        button.click();
    }
}

/**
 * Create ripple effect on button click
 */
function createRippleEffect(button, event) {
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 0.6s linear;
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        pointer-events: none;
    `;
    
    // Add ripple styles if not already added
    if (!document.getElementById('ripple-styles')) {
        const style = document.createElement('style');
        style.id = 'ripple-styles';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
            .btn-aether {
                position: relative;
                overflow: hidden;
            }
        `;
        document.head.appendChild(style);
    }
    
    button.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.parentNode.removeChild(ripple);
        }
    }, 600);
}

/**
 * Handle loading state functionality
 */
function handleLoadingState(button) {
    const originalText = button.textContent;
    const spinner = button.querySelector('.spinner');
    
    if (!spinner) {
        button.innerHTML = '<span class="spinner"></span>';
    }
    
    // Demo: Auto-complete loading after 3 seconds
    if (button.closest('.buttons-demo')) {
        setTimeout(() => {
            button.classList.remove('loading');
            button.innerHTML = originalText;
            
            // Re-add loading class after 2 seconds for demo
            setTimeout(() => {
                button.classList.add('loading');
                button.innerHTML = '<span class="spinner"></span>';
            }, 2000);
        }, 3000);
    }
}

/**
 * Setup sliding effect for buttons
 */
function setupSlidingEffect(button) {
    button.addEventListener('mouseenter', () => {
        button.style.background = 'linear-gradient(45deg, #4ecdc4, #44a08d)';
        button.style.transform = 'translateX(5px)';
    });
    
    button.addEventListener('mouseleave', () => {
        button.style.background = '';
        button.style.transform = '';
    });
}

/**
 * Setup bouncy effect for buttons
 */
function setupBouncyEffect(button) {
    button.addEventListener('click', () => {
        button.style.animation = 'bounce 0.5s ease';
        
        setTimeout(() => {
            button.style.animation = '';
        }, 500);
    });
    
    // Add bounce animation if not already added
    if (!document.getElementById('bounce-styles')) {
        const style = document.createElement('style');
        style.id = 'bounce-styles';
        style.textContent = `
            @keyframes bounce {
                0%, 20%, 60%, 100% {
                    transform: translateY(0);
                }
                40% {
                    transform: translateY(-10px);
                }
                80% {
                    transform: translateY(-5px);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Setup button demos with interactive features
 */
function setupButtonDemos() {
    // Toggle button states demo
    const toggleButtons = document.querySelectorAll('[data-toggle-demo]');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const states = ['primary', 'secondary', 'outline', 'ghost'];
            const currentState = states.find(state => button.classList.contains(state));
            const currentIndex = states.indexOf(currentState);
            const nextIndex = (currentIndex + 1) % states.length;
            
            // Remove current state
            button.classList.remove(currentState);
            // Add next state
            button.classList.add(states[nextIndex]);
            
            // Update button text
            button.textContent = states[nextIndex].charAt(0).toUpperCase() + states[nextIndex].slice(1);
        });
    });
    
    // Size toggle demo
    const sizeToggleButtons = document.querySelectorAll('[data-size-demo]');
    
    sizeToggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const sizes = ['xs', 'sm', 'md', 'lg', 'xl'];
            const currentSize = sizes.find(size => button.classList.contains(size));
            const currentIndex = sizes.indexOf(currentSize);
            const nextIndex = (currentIndex + 1) % sizes.length;
            
            // Remove current size
            button.classList.remove(currentSize);
            // Add next size
            button.classList.add(sizes[nextIndex]);
        });
    });
}

/**
 * Handle demo button clicks with feedback
 */
function handleDemoButtonClick(button) {
    // Show click feedback
    const originalText = button.textContent;
    
    if (!button.classList.contains('loading')) {
        button.textContent = 'Clicked!';
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.textContent = originalText;
            button.style.background = '';
        }, 1000);
    }
}

/**
 * Setup code copying functionality
 */
function setupCodeCopying() {
    const codeBlocks = document.querySelectorAll('.code-example pre code');
    
    codeBlocks.forEach(codeBlock => {
        const wrapper = codeBlock.closest('.code-example');
        const copyButton = document.createElement('button');
        
        copyButton.className = 'copy-code-btn';
        copyButton.innerHTML = 'Copy';
        copyButton.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: #4ecdc4;
            color: white;
            border: none;
            padding: 0.25rem 0.5rem;
            border-radius: 4px;
            font-size: 0.75rem;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.2s;
        `;
        
        wrapper.style.position = 'relative';
        wrapper.appendChild(copyButton);
        
        wrapper.addEventListener('mouseenter', () => {
            copyButton.style.opacity = '1';
        });
        
        wrapper.addEventListener('mouseleave', () => {
            copyButton.style.opacity = '0';
        });
        
        copyButton.addEventListener('click', () => {
            navigator.clipboard.writeText(codeBlock.textContent).then(() => {
                copyButton.textContent = 'Copied!';
                copyButton.style.background = '#28a745';
                
                setTimeout(() => {
                    copyButton.textContent = 'Copy';
                    copyButton.style.background = '#4ecdc4';
                }, 2000);
            });
        });
    });
}

/**
 * Setup smooth scrolling for page navigation
 */
function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerOffset = 120; // Account for fixed header and page nav
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                link.classList.add('active');
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.pageYOffset + 150;
        
        sections.forEach(section => {
            const sectionTop = section.getBoundingClientRect().top + window.pageYOffset;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    });
}

/**
 * Button state management utilities
 */
const ButtonUtils = {
    /**
     * Set button to loading state
     */
    setLoading: function(button, loadingText = '') {
        if (button.classList.contains('loading')) return;
        
        button.dataset.originalText = button.textContent;
        button.classList.add('loading');
        
        if (loadingText) {
            button.innerHTML = `<span class="spinner"></span> ${loadingText}`;
        } else {
            button.innerHTML = '<span class="spinner"></span>';
        }
        
        button.disabled = true;
    },
    
    /**
     * Remove loading state from button
     */
    removeLoading: function(button) {
        button.classList.remove('loading');
        button.disabled = false;
        
        if (button.dataset.originalText) {
            button.textContent = button.dataset.originalText;
            delete button.dataset.originalText;
        }
    },
    
    /**
     * Toggle button state
     */
    toggleState: function(button, state) {
        const states = ['primary', 'secondary', 'outline', 'ghost', 'electric', 'coral', 'lavender', 'emerald'];
        
        // Remove all states
        states.forEach(s => button.classList.remove(s));
        
        // Add new state
        if (state && states.includes(state)) {
            button.classList.add(state);
        }
    }
};


// Add to existing buttons.js

/**
 * Design System Data
 */
const DesignTokens = {
    'primary': {
        colors: {
            'Background Gradient': 'linear-gradient(135deg, #4ecdc4, #44a08d)',
            'Text Color': '#ffffff',
            'Shadow Color': 'rgba(78, 205, 196, 0.3)'
        },
        typography: {
            'Font Family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            'Font Size': '1rem',
            'Font Weight': '600',
            'Line Height': '1.2'
        },
        spacing: {
            'Padding': '0.75rem 1.5rem',
            'Margin': '0.25rem',
            'Border Radius': '25px'
        },
        effects: {
            'Box Shadow': '0 4px 15px rgba(78, 205, 196, 0.3)',
            'Hover Transform': 'translateY(-2px)',
            'Hover Shadow': '0 6px 20px rgba(78, 205, 196, 0.4)',
            'Transition': 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)'
        }
    },
    'secondary': {
        colors: {
            'Background': '#ffffff',
            'Text Color': '#333333',
            'Border': '1px solid #e1e5e9',
            'Shadow Color': 'rgba(0, 0, 0, 0.1)'
        },
        typography: {
            'Font Family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            'Font Size': '1rem',
            'Font Weight': '600',
            'Line Height': '1.2'
        },
        spacing: {
            'Padding': '0.75rem 1.5rem',
            'Margin': '0.25rem',
            'Border Radius': '25px'
        },
        effects: {
            'Box Shadow': '0 2px 8px rgba(0, 0, 0, 0.1)',
            'Hover Transform': 'translateY(-1px)',
            'Hover Shadow': '0 4px 12px rgba(0, 0, 0, 0.15)'
        }
    },
    'full-width-primary': {
        colors: {
            'Background Gradient': 'linear-gradient(135deg, #4ecdc4, #44a08d)',
            'Text Color': '#ffffff'
        },
        typography: {
            'Font Family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
            'Font Size': '1.125rem',
            'Font Weight': '600'
        },
        spacing: {
            'Padding': '1rem 2rem',
            'Width': '100%',
            'Max Width': '320px',
            'Border Radius': '25px'
        },
        responsive: {
            'Mobile Behavior': 'Full width up to 320px',
            'Desktop Behavior': 'Max width constraint',
            'Margin': '0.5rem auto (centered)'
        }
    }
};

/**
 * Open design sidebar with component specifications
 */
function openDesignSidebar(componentType) {
    const sidebar = document.getElementById('designSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    const sidebarContent = document.getElementById('sidebarContent');
    
    const tokens = DesignTokens[componentType];
    
    // Call generateTokensHTML with both componentType and tokens
    sidebarContent.innerHTML = generateTokensHTML(componentType, tokens);
    
    // Show the sidebar
    if (sidebar && overlay) {
        sidebar.classList.add('open');
        overlay.classList.add('active');
    }
}



/**
 * Generate HTML for design tokens display in sidebar
 * @param {string} componentType - The component type name (e.g., 'primary', 'secondary')
 * @param {Object} tokens - Design tokens object with categories and properties
 * @returns {string} HTML string for the sidebar content
 */
function generateTokensHTML(componentType, tokens) {
    if (!tokens || typeof tokens !== 'object') {
        return `<div class="no-tokens">
                    <h3>No Design Specifications</h3>
                    <p>No specifications available for component: <strong>${componentType}</strong></p>
                    <p><small>Available components: ${Object.keys(DesignTokens).join(', ')}</small></p>
                </div>`;
    }

    let html = `<div class="design-tokens-container">
                   <div class="component-header">
                       <h2>${componentType.charAt(0).toUpperCase() + componentType.slice(1)} Component</h2>
                       <p class="component-subtitle">Design System Specifications</p>
                   </div>`;

    // Loop through each category in the tokens (colors, typography, spacing, effects, etc.)
    Object.entries(tokens).forEach(([category, properties]) => {
        const categoryTitle = category.charAt(0).toUpperCase() + category.slice(1);
        
        html += `<section class="token-section">
                    <h3 class="section-title">${categoryTitle}</h3>
                    <div class="token-list">`;

        if (properties && typeof properties === 'object') {
            Object.entries(properties).forEach(([key, value]) => {
                let visualElement = '';
                
                // Add visual previews for colors, gradients, shadows
                if (key.toLowerCase().includes('color') || 
                    key.toLowerCase().includes('background') || 
                    key.toLowerCase().includes('shadow')) {
                    
                    if (value.includes('gradient') || value.includes('linear-gradient')) {
                        visualElement = `<div class="color-preview gradient-preview" style="background: ${value};" title="${value}"></div>`;
                    } else if (value.match(/^#[0-9A-F]{6}$/i) || 
                              value.startsWith('rgb') || 
                              value.startsWith('rgba')) {
                        visualElement = `<div class="color-preview solid-preview" style="background-color: ${value};" title="${value}"></div>`;
                    }
                }

                html += `<div class="token-row">
                            <div class="token-info">
                                <span class="token-name">${key}</span>
                                <div class="token-display">
                                    ${visualElement}
                                    <code class="token-value">${value}</code>
                                </div>
                            </div>
                         </div>`;
            });
        } else {
            html += `<div class="token-row">
                        <span class="no-properties">No properties defined for this category</span>
                     </div>`;
        }

        html += `</div></section>`;
    });

    html += `</div>`;
    return html;
}


/**
 * Close design sidebar
 */
function closeDesignSidebar() {
    const sidebar = document.getElementById('designSidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
}

/**
 * Initialize design sidebar functionality
 */
function initializeDesignSidebar() {
    const closeSidebar = document.getElementById('closeSidebar');
    const overlay = document.getElementById('sidebarOverlay');

    // Close sidebar handlers
    closeSidebar.addEventListener('click', closeDesignSidebar);
    overlay.addEventListener('click', closeDesignSidebar);
    
    // ESC key to close sidebar
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDesignSidebar();
        }
    });
}


// Update the main DOMContentLoaded event
document.addEventListener('DOMContentLoaded', function() {
    initializeButtons();
    setupButtonDemos();
    setupCodeCopying();
    setupSmoothScrolling();
    initializeDesignSidebar(); // Add this line
});


// Export for use in other scripts
window.AetherButtons = {
    ButtonUtils,
    initializeButtons,
    createRippleEffect
};
