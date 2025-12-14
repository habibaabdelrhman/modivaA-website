// ========================= MENU TOGGLE =========================
const menuBtn = document.getElementById('menuBtn');
const sideMenu = document.getElementById('sideMenu');
const closeBtn = document.querySelector('.close-btn');

menuBtn.addEventListener('click', () => {
    sideMenu.classList.toggle('open');
});

closeBtn.addEventListener('click', () => {
    sideMenu.classList.remove('open');
});

// ========================= SELECT SIZE =========================
const allProducts = document.querySelectorAll('.product-card');

allProducts.forEach(product => {
    const sizeButtons = product.querySelectorAll('.sizes button');

    sizeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            sizeButtons.forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
        });
    });
});

// ========================= ADD TO CART =========================
const addToCartBtns = document.querySelectorAll('.add-cart-btn');
const cartIcon = document.querySelector('.fa-shopping-cart');
const cartIconLink = cartIcon.parentElement;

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
        const selectedSizeBtn = product.querySelector('.sizes button.selected');

        if (!selectedSizeBtn) {
            alert('Please select a size before adding to cart!');
            return;
        }

        const selectedSize = selectedSizeBtn.innerText;

        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.push({ name: productName, price: productPrice, size: selectedSize });
        localStorage.setItem('cart', JSON.stringify(cart));

        alert(`${productName} (Size: ${selectedSize}) added to cart!`);

        updateCartCount();
    });
});

cartIconLink.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = '../cart/Cart.html';
});

// ========================= MEDIA SLIDER =========================
const mediaSlides = document.querySelectorAll('.media-slider img, .media-slider video');
let currentMedia = 0;

const nextMediaSlide = () => {
    mediaSlides[currentMedia].classList.remove('active');
    if (mediaSlides[currentMedia].tagName === 'VIDEO') {
        mediaSlides[currentMedia].pause();
        mediaSlides[currentMedia].currentTime = 0;
    }

    currentMedia = (currentMedia + 1) % mediaSlides.length;

    mediaSlides[currentMedia].classList.add('active');

    if (mediaSlides[currentMedia].tagName === 'VIDEO') {
        mediaSlides[currentMedia].play();
    }
};

setInterval(nextMediaSlide, 5000);

// ========================= FAVORITE ICON =========================
const favIcons = document.querySelectorAll('.fav-icon');

let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

favIcons.forEach(icon => {
    const productCard = icon.closest('.product-card');
    const productName = productCard.querySelector('h3').innerText;
    const productPrice = productCard.querySelector('p').innerText;
    const productImg = productCard.querySelector('img').src;

    icon.classList.remove('fa-solid');
    icon.classList.add('fa-regular');
    icon.style.color = "#000";

    icon.addEventListener('click', () => {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid');
        icon.style.color = "#ff4d6d";

        if (!favorites.some(fav => fav.name === productName)) {
            favorites.push({ name: productName, price: productPrice, img: productImg });
            localStorage.setItem('favorites', JSON.stringify(favorites));
        }

        // الذهاب مباشرة إلى صفحة المفضلة
        window.location.href = '/frontend/favourite/favorites.html';
    });
});

// ========================= HEADER FAVORITES ICON =========================
const headerFavIcon = document.querySelector('.header-fav-icon');

if (headerFavIcon) {
    headerFavIcon.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = '/frontend/favourite/favorites.html';
    });
}
// ========================= BACKEND COMMUNICATION =========================
fetch("http://localhost:5000/api/hello")
    .then(res => res.json())
    .then(data => {
        document.getElementById("msg").textContent = data.message;
    })
    .catch(err => console.log("Error:", err));