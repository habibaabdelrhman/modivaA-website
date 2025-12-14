// ========================= HEART ICON TOGGLE =========================
const hearts = document.querySelectorAll('.fav-icon');

hearts.forEach(heart => {
    heart.addEventListener('click', () => {
        heart.classList.toggle('fa-solid');
        heart.classList.toggle('fa-regular');

        const productName = heart.closest('.product-card').querySelector('h3').innerText;

        let favs = JSON.parse(localStorage.getItem('favorites') || '[]');

        if (heart.classList.contains('fa-solid')) {
            favs.push(productName);
        } else {
            favs = favs.filter(item => item !== productName);
        }

        localStorage.setItem('favorites', JSON.stringify(favs));
    });
});

// ========================= ADD TO CART =========================
const addToCartBtns = document.querySelectorAll('.add-cart-btn');
const cartIcon = document.querySelector('.fa-shopping-cart');
const cartIconLink = cartIcon.parentElement;

// Update cart badge
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    let count = cart.length;

    const oldBadge = cartIcon.parentElement.querySelector('.cart-count');
    if (oldBadge) oldBadge.remove();

    if (count > 0) {
        const badge = document.createElement('span');
        badge.classList.add('cart-count');
        badge.innerText = count;
        cartIcon.parentElement.appendChild(badge);
    }
}

updateCartCount();

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        const product = btn.closest('.product-card');
        const productName = product.querySelector('h3').innerText;
        const productPrice = product.querySelector('p').innerText;

        // If no size system, remove this
        const sizeBtn = product.querySelector('.sizes button.selected');
        const selectedSize = sizeBtn ? sizeBtn.innerText : "Free Size";

        // Store product
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.push({
            name: productName,
            price: productPrice,
            size: selectedSize,
            quantity: 1
        });

        localStorage.setItem('cart', JSON.stringify(cart));

        alert(`${productName} added to cart!`);

        updateCartCount();
    });
});

// Go to cart page when clicking icon
cartIconLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = '../cart/Cart.html';
});

// ========================= SIMPLE IMAGE SLIDER =========================
const sliderImages = document.querySelectorAll('.media-slider img');
let currentSlide = 0;

if (sliderImages.length > 0) {
    sliderImages[currentSlide].style.opacity = 1;

    setInterval(() => {
        sliderImages[currentSlide].style.opacity = 0;
        currentSlide = (currentSlide + 1) % sliderImages.length;
        sliderImages[currentSlide].style.opacity = 1;
    }, 4000);
}