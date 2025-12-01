/*
===================================================================
BOOK HAVEN BOOKSTORE - JAVASCRIPT FILE
Task 3.2: Storing Data With Web Storage
===================================================================

This JavaScript file adds web storage functionality:
- sessionStorage for shopping cart (Add to Cart, View Cart, Clear Cart, Process Order)
- localStorage for custom order information (About Us/Contact forms)
*/

// ===================================================================
// WEB STORAGE HELPER FUNCTIONS
// ===================================================================

/**
 * Get shopping cart items from sessionStorage
 * @returns {Array} Array of cart items
 */
function getCartFromStorage() {
    const cartData = sessionStorage.getItem('cartItems');
    return cartData ? JSON.parse(cartData) : [];
}

/**
 * Save shopping cart items to sessionStorage
 * @param {Array} cart - Array of cart items
 */
function saveCartToStorage(cart) {
    sessionStorage.setItem('cartItems', JSON.stringify(cart));
}

/**
 * Clear shopping cart from sessionStorage
 */
function clearCartStorage() {
    sessionStorage.removeItem('cartItems');
}

// ===================================================================
// SUBSCRIBE FUNCTIONALITY (ALL PAGES)
// ===================================================================

/**
 * Handle newsletter subscription
 * Shows alert when user subscribes
 */
function handleSubscribe(event) {
    event.preventDefault();
    
    const emailInput = document.getElementById('footer-email');
    
    if (emailInput && emailInput.value.trim() !== '') {
        alert('Thank you for subscribing.');
        emailInput.value = '';
    }
}

// ===================================================================
// ADD TO CART FUNCTIONALITY (GALLERY PAGE)
// ===================================================================

/**
 * Add item to shopping cart and save to sessionStorage
 * @param {string} itemName - Name of the item to add
 */
function addToCart(itemName) {
    // Get current cart from sessionStorage
    let shoppingCart = getCartFromStorage();
    
    // Add new item
    shoppingCart.push(itemName);
    
    // Save updated cart to sessionStorage
    saveCartToStorage(shoppingCart);
    
    // Show confirmation alert
    alert('Item added to the cart');
    
    // Log for debugging
    console.log('Cart contents:', shoppingCart);
    console.log('sessionStorage updated:', sessionStorage.getItem('cartItems'));
}

/**
 * Initialize Add to Cart buttons
 */
function initializeAddToCartButtons() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-button');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCell = this.closest('td');
            const productName = productCell.querySelector('h3').textContent;
            addToCart(productName);
        });
    });
}

// ===================================================================
// VIEW CART MODAL FUNCTIONALITY (GALLERY PAGE)
// ===================================================================

/**
 * Open the shopping cart modal and display items from sessionStorage
 */
function viewCart() {
    const modal = document.getElementById('cart-modal');
    const cartItemsList = document.getElementById('cart-items-list');
    
    if (modal && cartItemsList) {
        // Get cart items from sessionStorage
        const shoppingCart = getCartFromStorage();
        
        // Clear existing items in modal
        cartItemsList.innerHTML = '';
        
        if (shoppingCart.length === 0) {
            cartItemsList.innerHTML = '<p>Your cart is empty.</p>';
        } else {
            // Create list of cart items
            const ul = document.createElement('ul');
            shoppingCart.forEach(item => {
                const li = document.createElement('li');
                li.textContent = item;
                ul.appendChild(li);
            });
            cartItemsList.appendChild(ul);
        }
        
        // Show the modal
        modal.style.display = 'block';
        
        console.log('View Cart - Items from sessionStorage:', shoppingCart);
    }
}

/**
 * Close the shopping cart modal
 */
function closeCart() {
    const modal = document.getElementById('cart-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// ===================================================================
// CLEAR CART FUNCTIONALITY (GALLERY PAGE)
// ===================================================================

/**
 * Clear all items from shopping cart and sessionStorage
 */
function clearCart() {
    // Get current cart from sessionStorage
    const shoppingCart = getCartFromStorage();
    
    if (shoppingCart.length === 0) {
        alert('No items to clear.');
    } else {
        // Clear sessionStorage
        clearCartStorage();
        
        alert('Cart cleared!');
        
        // Update the modal display
        const cartItemsList = document.getElementById('cart-items-list');
        if (cartItemsList) {
            cartItemsList.innerHTML = '<p>Your cart is empty.</p>';
        }
        
        console.log('Cart cleared - sessionStorage:', sessionStorage.getItem('cartItems'));
    }
}

// ===================================================================
// PROCESS ORDER FUNCTIONALITY (GALLERY PAGE)
// ===================================================================

/**
 * Process the order, clear cart and sessionStorage
 */
function processOrder() {
    // Get current cart from sessionStorage
    const shoppingCart = getCartFromStorage();
    
    if (shoppingCart.length === 0) {
        alert('Cart is empty.');
    } else {
        alert('Thank you for your order!');
        
        // Clear sessionStorage
        clearCartStorage();
        
        // Update the modal display
        const cartItemsList = document.getElementById('cart-items-list');
        if (cartItemsList) {
            cartItemsList.innerHTML = '<p>Your cart is empty.</p>';
        }
        
        // Close the modal
        closeCart();
        
        console.log('Order processed - sessionStorage cleared:', sessionStorage.getItem('cartItems'));
    }
}

// ===================================================================
// CONTACT FORM FUNCTIONALITY (ABOUT US / CONTACT PAGES)
// ===================================================================

/**
 * Handle contact form submission and save to localStorage
 */
function handleContactFormSubmit(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const feedbackInput = document.getElementById('feedback');
    
    if (nameInput && emailInput && feedbackInput) {
        const name = nameInput.value.trim();
        const email = emailInput.value.trim();
        const feedback = feedbackInput.value.trim();
        
        // Get subject if it exists (contact page)
        const subjectInput = document.getElementById('subject');
        const subject = subjectInput ? subjectInput.value.trim() : '';
        
        // Get phone if it exists
        const phoneInput = document.getElementById('phone');
        const phone = phoneInput ? phoneInput.value.trim() : '';
        
        // Get custom order checkbox if it exists
        const customOrderCheckbox = document.getElementById('custom-order');
        const customOrder = customOrderCheckbox ? customOrderCheckbox.checked : false;
        
        // Check required fields
        if (name === '' || email === '' || feedback === '') {
            alert('Please enter your name, email, and feedback!');
        } else if (subjectInput && subject === '') {
            alert('Please enter a subject!');
        } else {
            // Create customer data object
            const customerData = {
                name: name,
                email: email,
                phone: phone,
                feedback: feedback,
                customOrder: customOrder
            };
            
            // Save to localStorage using customer name as key
            localStorage.setItem(name, JSON.stringify(customerData));
            
            // Show success message
            alert(`Thank you for your message, ${name}!`);
            
            // Log for debugging
            console.log('Customer data saved to localStorage:', customerData);
            console.log('localStorage content:', localStorage.getItem(name));
            
            // Clear the form
            nameInput.value = '';
            emailInput.value = '';
            feedbackInput.value = '';
            
            if (phoneInput) phoneInput.value = '';
            if (customOrderCheckbox) customOrderCheckbox.checked = false;
            if (subjectInput) subjectInput.value = '';
            
            const inquiryType = document.getElementById('inquiry-type');
            if (inquiryType) inquiryType.selectedIndex = 0;
        }
    }
}

/**
 * Initialize contact form
 */
function initializeContactForm() {
    const contactForms = document.querySelectorAll('form');
    
    contactForms.forEach(form => {
        const nameInput = form.querySelector('#name');
        if (nameInput) {
            form.addEventListener('submit', handleContactFormSubmit);
        }
    });
}

// ===================================================================
// MODAL CLICK OUTSIDE TO CLOSE
// ===================================================================

/**
 * Close modal when clicking outside of it
 */
window.onclick = function(event) {
    const modal = document.getElementById('cart-modal');
    if (event.target === modal) {
        closeCart();
    }
}

// ===================================================================
// INITIALIZATION
// ===================================================================

/**
 * Initialize all JavaScript functionality when page loads
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Book Haven Bookstore - Task 3.2 JavaScript Loaded');
    console.log('Web Storage Available:', typeof(Storage) !== "undefined");
    
    // Initialize Subscribe functionality (all pages)
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', handleSubscribe);
    }
    
    // Initialize Gallery page functionality
    const viewCartButton = document.querySelector('.view-cart-button');
    if (viewCartButton) {
        // Initialize Add to Cart buttons
        initializeAddToCartButtons();
        
        // Initialize View Cart button
        viewCartButton.addEventListener('click', viewCart);
        
        // Initialize Clear Cart button
        const clearCartButton = document.getElementById('clear-cart-btn');
        if (clearCartButton) {
            clearCartButton.addEventListener('click', clearCart);
        }
        
        // Initialize Process Order button
        const processOrderButton = document.getElementById('process-order-btn');
        if (processOrderButton) {
            processOrderButton.addEventListener('click', processOrder);
        }
        
        // Initialize Close button
        const closeButton = document.querySelector('.close-modal');
        if (closeButton) {
            closeButton.addEventListener('click', closeCart);
        }
        
        // Log initial cart state
        console.log('Initial cart from sessionStorage:', getCartFromStorage());
    }
    
    // Initialize Contact Form functionality (about/contact pages)
    initializeContactForm();
    
    console.log('All event listeners initialized successfully');
});

// ===================================================================
// UTILITY FUNCTIONS
// ===================================================================

/**
 * Get cart count (useful for future enhancements)
 * @returns {number} Number of items in cart
 */
function getCartCount() {
    return getCartFromStorage().length;
}

/**
 * Get cart items (useful for future enhancements)
 * @returns {Array} Array of item names in cart
 */
function getCartItems() {
    return [...getCartFromStorage()];
}

// ===================================================================
// END OF JAVASCRIPT FILE
// ===================================================================