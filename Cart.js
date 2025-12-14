// ========================= LOAD CART =========================
const cartContainer = document.getElementById('cart-items');
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty!</p>";
} else {
    cart.forEach((item, index) => {
        const itemRow = document.createElement('div');
        itemRow.classList.add('input-row');

        itemRow.innerHTML = `
            <label class="label">Product</label>
            <input type="text" class="input-field" value="${item.name}" readonly>
            <label class="label">Size</label>
            <input type="text" class="input-field" value="${item.size}" readonly>
            <label class="label">Price</label>
            <input type="text" class="input-field" value="${item.price}" readonly>
            <label class="label">Quantity</label>
            <input type="number" class="input-field quantity" min="1" value="1">
            <button class="btn-secondary remove-btn" data-index="${index}">Remove</button>
        `;
        cartContainer.appendChild(itemRow);
    });
}

// ========================= REMOVE ITEM =========================
const removeButtons = document.querySelectorAll('.remove-btn');
removeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const index = btn.dataset.index;
        cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(cart));
        location.reload();
    });
});

// ========================= ORDER =========================
const orderBtn = document.querySelector('.btn-primary');
const addressInput = document.getElementById('address');

orderBtn.addEventListener('click', () => {
    const address = addressInput.value.trim();
    if (!address) {
        alert('Please enter your delivery address!');
        addressInput.focus();
        return;
    }

    const quantities = document.querySelectorAll('.quantity');
    cart.forEach((item, i) => {
        item.quantity = parseInt(quantities[i].value) || 1;
    });

    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    // ========================= ORDER SUMMARY =========================
    let orderSummary = 'Order Summary:\n---------------------\n';
    cart.forEach(item => {
        orderSummary += `Product: ${item.name}\nSize: ${item.size}\nQuantity: ${item.quantity}\nPrice: ${item.price}\n\n`;
    });
    orderSummary += `Delivery Address: ${address}`;

    alert(orderSummary);

    // Clear cart and redirect
    localStorage.removeItem('cart');
    window.location.href = 'Main-page.html';
    window.location.href = 'woman.html';
});

// Make sure DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const continueBtn = document.getElementById('continueBtn');

    continueBtn.addEventListener('click', () => {
        // Redirect to main page
        window.location.href = '../main/Main-page.html';

    });
});