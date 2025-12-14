// ========================= GLOBAL VARIABLES =========================
const favoritesGrid = document.querySelector('.favorites-grid');
let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');

// ========================= FUNCTION TO SAVE FAVORITES =========================
function saveFavorites() {
    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// ========================= HANDLE HEART CLICK (MAIN PAGE) =========================
function handleHeartClick(icon) {
    const productCard = icon.closest('.product-card');
    const productId = productCard.dataset.id;
    const productName = productCard.querySelector('h3').innerText;
    const productPrice = productCard.querySelector('p').innerText;
    const productImg = productCard.querySelector('img').src;

    // تحقق إذا المنتج موجود مسبقًا
    const index = favorites.findIndex(p => p.id === productId);

    if (index === -1) {
        // إضافة إلى المفضلة
        favorites.push({ id: productId, name: productName, price: productPrice, img: productImg });
        icon.classList.add('active');
        icon.style.color = '#d64141'; // لون القلب عند التفعيل
    } else {
        // إزالة المنتج من المفضلة
        favorites.splice(index, 1);
        icon.classList.remove('active');
        icon.style.color = '#000'; // اللون الافتراضي
    }

    saveFavorites();
}

// ========================= INITIALIZE HEART ICONS ON MAIN PAGE =========================
document.querySelectorAll('.fav-icon').forEach(icon => {
    const productCard = icon.closest('.product-card');
    const productId = productCard.dataset.id;

    // ضبط الحالة الأولية للقلب
    if (favorites.some(p => p.id === productId)) {
        icon.classList.add('active');
        icon.style.color = '#d64141';
    }

    icon.addEventListener('click', () => handleHeartClick(icon));
});

// ========================= FAVORITES PAGE RENDERING =========================
function renderFavoritesPage() {
    if (!favoritesGrid) return;

    favoritesGrid.innerHTML = '';

    if (favorites.length === 0) {
        favoritesGrid.innerHTML = '<p class="empty-msg" style="text-align:center; font-size:1.2rem;">No favorite products yet.</p>';
        return;
    }

    favorites.forEach((product, index) => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.dataset.id = product.id;

        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.price}</p>
            <div class="card-actions">
                <button class="add-cart-btn">Add to Cart</button>
                <i class="fa-solid fa-heart fav-icon active" title="Remove from favorites"></i>
            </div>
        `;

        // إزالة المنتج المحدد فقط عند الضغط على القلب
        card.querySelector('.fav-icon').addEventListener('click', () => {
            favorites.splice(index, 1);
            saveFavorites();
            renderFavoritesPage();
        });

        // إضافة إلى سلة الشراء
        card.querySelector('.add-cart-btn').addEventListener('click', () => {
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                size: 'One Size'
            });
            localStorage.setItem('cart', JSON.stringify(cart));
            alert(`${product.name} added to cart!`);
        });

        favoritesGrid.appendChild(card);
    });
}

// ========================= INITIALIZE FAVORITES PAGE =========================
if (favoritesGrid) {
    renderFavoritesPage();
}

// ========================= ADD TO CART ICON ON MAIN PAGE =========================
const addToCartBtns = document.querySelectorAll('.add-cart-btn');
addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const product = btn.closest('.product-card');
        const productName = product.querySelector('h3').innerText;
        const productPrice = product.querySelector('p').innerText;
        const selectedSizeBtn = product.querySelector('.sizes button.selected');
        const selectedSize = selectedSizeBtn ? selectedSizeBtn.innerText : 'One Size';

        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.push({ name: productName, price: productPrice, size: selectedSize });
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`${productName} (Size: ${selectedSize}) added to cart!`);
    });
});