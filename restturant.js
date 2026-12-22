const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });
}

const cartItems = document.querySelector('#cartItems');
const cartTotal = document.querySelector('#cartTotal');
const cartMessage = document.querySelector('#cartMessage');
let cart = [];

function renderCart() {
    if (!cartItems || !cartTotal) return;

    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const row = document.createElement('li');
        row.innerHTML = `<span>${item.name}</span><strong>KSh ${item.price.toLocaleString()}</strong>`;
        row.title = 'Item ' + (index + 1);
        cartItems.appendChild(row);
    });

    cartTotal.textContent = total.toLocaleString();
}

document.querySelectorAll('.order-btn').forEach(button => {
    button.addEventListener('click', () => {
        cart.push({
            name: button.dataset.name,
            price: Number(button.dataset.price)
        });
        renderCart();
        if (cartMessage) cartMessage.textContent = `${button.dataset.name} added to your order.`;
    });
});

const checkoutBtn = document.querySelector('#checkoutBtn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            if (cartMessage) cartMessage.textContent = 'Please add at least one meal before checkout.';
            return;
        }
        if (cartMessage) cartMessage.textContent = 'Your order is ready! Call +254 700 000 000 to complete it.';
    });
}

const reservationForm = document.querySelector('#reservationForm');
if (reservationForm) {
    const bookingDate = document.querySelector('#bookingDate');
    const today = new Date();
    const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
        .toISOString().split('T')[0];

    if (bookingDate) bookingDate.min = localToday;

    reservationForm.addEventListener('submit', event => {
        event.preventDefault();
        const name = document.querySelector('#guestName').value.trim();
        const message = document.querySelector('#reservationMessage');
        if (message) message.textContent = `Thank you, ${name}. Your reservation request has been received.`;
        reservationForm.reset();
    });
}

const contactForm = document.querySelector('#contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        const name = document.querySelector('#contactName').value.trim();
        const feedback = document.querySelector('#contactFeedback');
        if (feedback) feedback.textContent = `Thank you, ${name}. Your message has been sent.`;
        contactForm.reset();
    });
}
