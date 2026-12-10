
// ==========================================
// AMAZON CLONE - MAIN JAVASCRIPT
// ==========================================


// 1. PRODUCT DATA
// ==========================================

const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 14.49,
        oldPrice: 19.95,
        discount: 27,
        rating: 4.5,
        image: "./assets/product2-1.jpg",
        description: "Comfortable wireless headphones with quality sound."
    },
    {
        id: 2,
        name: "Modern Smart Watch",
        category: "Electronics",
        price: 18.99,
        oldPrice: 25.99,
        discount: 27,
        rating: 4.4,
        image: "./assets/product2-2.jpg",
        description: "Track your activity and stay connected."
    },
    {
        id: 3,
        name: "Portable Home Speaker",
        category: "Electronics",
        price: 21.49,
        oldPrice: 29.99,
        discount: 28,
        rating: 4.6,
        image: "./assets/product2-3.jpg",
        description: "Portable speaker for music anywhere."
    },
    {
        id: 4,
        name: "Premium Travel Backpack",
        category: "Fashion",
        price: 19.99,
        oldPrice: 27.99,
        discount: 29,
        rating: 4.3,
        image: "./assets/product2-4.jpg",
        description: "Spacious backpack for travel and everyday use."
    },
    {
        id: 5,
        name: "Modern Table Lamp",
        category: "Home",
        price: 12.49,
        oldPrice: 17.99,
        discount: 31,
        rating: 4.5,
        image: "./assets/product2-5.jpg",
        description: "Stylish lighting for your bedroom or office."
    },
    {
        id: 6,
        name: "Sports Water Bottle",
        category: "Sports",
        price: 9.99,
        oldPrice: 14.99,
        discount: 33,
        rating: 4.2,
        image: "./assets/product2-6.jpg",
        description: "Reusable bottle for workouts and outdoor trips."
    },
    {
        id: 7,
        name: "Wireless Computer Mouse",
        category: "Electronics",
        price: 11.49,
        oldPrice: 15.99,
        discount: 28,
        rating: 4.4,
        image: "./assets/product2-7.jpg",
        description: "Smooth and responsive wireless mouse."
    },
    {
        id: 8,
        name: "Fashion Sunglasses",
        category: "Fashion",
        price: 13.99,
        oldPrice: 19.99,
        discount: 30,
        rating: 4.1,
        image: "./assets/product2-8.jpg",
        description: "Modern sunglasses for everyday style."
    },
    {
        id: 9,
        name: "Decorative Home Accessory",
        category: "Home",
        price: 16.49,
        oldPrice: 22.99,
        discount: 28,
        rating: 4.3,
        image: "./assets/product2-9.jpg",
        description: "Give your living space a fresh look."
    },
    {
        id: 10,
        name: "Fitness Training Equipment",
        category: "Sports",
        price: 22.49,
        oldPrice: 29.99,
        discount: 25,
        rating: 4.6,
        image: "./assets/product2-10.jpg",
        description: "Useful equipment for your home workout."
    },
    {
        id: 11,
        name: "Daily Use Notebook",
        category: "Books",
        price: 7.99,
        oldPrice: 10.99,
        discount: 27,
        rating: 4.2,
        image: "./assets/product2-11.jpg",
        description: "A practical notebook for notes and planning."
    },
    {
        id: 12,
        name: "Premium Desk Organizer",
        category: "Home",
        price: 15.49,
        oldPrice: 21.99,
        discount: 30,
        rating: 4.4,
        image: "./assets/product2-12.jpg",
        description: "Keep your workspace organized and tidy."
    }
];


// 2. LOCAL STORAGE
// ==========================================

function loadStorage(key, fallback) {
    try {
        const saved = JSON.parse(localStorage.getItem(key));

        return Array.isArray(saved) ? saved : fallback;
    } catch (error) {
        console.warn(`Could not load ${key}:`, error);
        return fallback;
    }
}

let cart = loadStorage("amazonCart", []);
let wishlist = loadStorage("amazonWishlist", []);

function saveCart() {
    localStorage.setItem("amazonCart", JSON.stringify(cart));
}

function saveWishlist() {
    localStorage.setItem("amazonWishlist", JSON.stringify(wishlist));
}


// 3. SELECT HTML ELEMENTS
// ==========================================

const productGrid = document.getElementById("product-grid");
const wishlistGrid = document.getElementById("wishlist-grid");

const wishlistEmpty = document.getElementById("wishlist-empty");
const noProducts = document.getElementById("no-products");

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const cartDrawer = document.getElementById("cart-drawer");
const cartOverlay = document.getElementById("cart-overlay");


// 4. PRODUCT CARD TEMPLATE
// ==========================================

function createProductCard(product) {

    const isFavorite = wishlist.includes(product.id);

    return `
        <article class="product-card">

            <div class="product-img-container">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >
            </div>

            <h3 class="product-name">
                ${product.name}
            </h3>

            <p class="product-rating">
                ★★★★★
                <span>${product.rating}/5</span>
            </p>

            <div class="product-offer">
                <p>${product.discount}% off</p>
                <span>Deal</span>
            </div>

            <p class="product-price">
                <strong>$${product.price.toFixed(2)}</strong>
                <del>$${product.oldPrice.toFixed(2)}</del>
            </p>

            <p class="product-description">
                ${product.description}
            </p>

            <div class="product-actions">

                <button
                    class="add-cart-btn"
                    data-action="add"
                    data-id="${product.id}"
                    type="button"
                >
                    Add to Cart
                </button>

                <button
                    class="wishlist-btn ${isFavorite ? "active" : ""}"
                    data-action="wishlist"
                    data-id="${product.id}"
                    type="button"
                    aria-label="Add ${product.name} to wishlist"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>

        </article>
    `;
}


// 5. DISPLAY PRODUCTS
// ==========================================

function renderProducts(productList = products) {

    productGrid.innerHTML = productList
        .map(createProductCard)
        .join("");

    noProducts.hidden = productList.length !== 0;
}

function renderWishlist() {

    const wishlistProducts = products.filter(product =>
        wishlist.includes(product.id)
    );

    wishlistGrid.innerHTML = wishlistProducts
        .map(createProductCard)
        .join("");

    wishlistEmpty.hidden = wishlistProducts.length !== 0;
}


// 6. SEARCH AND CATEGORY FILTER
// ==========================================

function filterProducts() {

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categorySelect.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    renderProducts(filteredProducts);
}

searchInput.addEventListener("input", filterProducts);

categorySelect.addEventListener("change", filterProducts);

searchForm.addEventListener("submit", event => {
    event.preventDefault();

    filterProducts();

    document.getElementById("deals").scrollIntoView({
        behavior: "smooth"
    });
});


// 7. ADD PRODUCTS TO CART
// ==========================================

function addToCart(productId) {

    const existingItem = cart.find(item =>
        item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: productId,
            quantity: 1
        });
    }

    saveCart();
    updateCart();

    openCart();
}


// 8. REMOVE PRODUCTS FROM CART
// ==========================================

function removeFromCart(productId) {

    cart = cart.filter(item =>
        item.id !== productId
    );

    saveCart();
    updateCart();
}


// 9. CHANGE CART QUANTITY
// ==========================================

function changeQuantity(productId, change) {

    const item = cart.find(item =>
        item.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    updateCart();
}


// 10. UPDATE CART DISPLAY
// ==========================================

function updateCart() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-message">
                Your shopping cart is empty.
                Start shopping!
            </p>
        `;

        cartTotal.textContent = "0.00";

        return;
    }

    let totalPrice = 0;

    cartItems.innerHTML = cart.map(item => {

        const product = products.find(product =>
            product.id === item.id
        );

        if (!product) return "";

        const itemTotal = product.price * item.quantity;

        totalPrice += itemTotal;

        return `
            <div class="cart-item">

                <img src="${product.image}" alt="${product.name}">

                <div>

                    <h4>${product.name}</h4>

                    <p>$${product.price.toFixed(2)}</p>

                    <div class="cart-item-controls">

                        <button
                            data-action="decrease"
                            data-id="${product.id}"
                            type="button"
                            aria-label="Decrease quantity"
                        >−</button>

                        <span>${item.quantity}</span>

                        <button
                            data-action="increase"
                            data-id="${product.id}"
                            type="button"
                            aria-label="Increase quantity"
                        >+</button>

                        <button
                            class="remove-item"
                            data-action="remove"
                            data-id="${product.id}"
                            type="button"
                        >
                            Remove
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");

    cartTotal.textContent = totalPrice.toFixed(2);
}


// 11. WISHLIST FUNCTIONALITY
// ==========================================

function toggleWishlist(productId) {

    if (wishlist.includes(productId)) {

        wishlist = wishlist.filter(id =>
            id !== productId
        );

    } else {

        wishlist.push(productId);

    }

    saveWishlist();

    renderProducts(
        getCurrentFilteredProducts()
    );

    renderWishlist();
}


// Remember current search and category when rerendering cards.

function getCurrentFilteredProducts() {

    const searchTerm = searchInput.value
        .trim()
        .toLowerCase();

    const selectedCategory = categorySelect.value;

    return products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });
}


// 12. PRODUCT BUTTON EVENTS
// ==========================================

function handleProductAction(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "add") {
        addToCart(productId);
    }

    if (action === "wishlist") {
        toggleWishlist(productId);
    }
}

productGrid.addEventListener("click", handleProductAction);

wishlistGrid.addEventListener("click", handleProductAction);


// 13. CART BUTTON EVENTS
// ==========================================

cartItems.addEventListener("click", event => {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "increase") {
        changeQuantity(productId, 1);
    }

    if (action === "decrease") {
        changeQuantity(productId, -1);
    }

    if (action === "remove") {
        removeFromCart(productId);
    }

});


// 14. OPEN AND CLOSE CART
// ==========================================

function openCart() {

    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");

    document.body.style.overflow = "hidden";
}

function closeCart() {

    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");

    document.body.style.overflow = "";
}

document.getElementById("open-cart")
    .addEventListener("click", openCart);

document.getElementById("close-cart")
    .addEventListener("click", closeCart);

cartOverlay.addEventListener("click", closeCart);

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeCart();
    }

});


// 15. CHECKOUT DEMONSTRATION
// ==========================================

document.getElementById("checkout-btn")
    .addEventListener("click", () => {

        if (cart.length === 0) {

            alert("Your shopping cart is empty!");

            return;
        }

        alert(
            "Thank you for shopping!\n\n" +
            "This is a portfolio demo. " +
            "Real payment processing is not connected yet."
        );

    });


// 16. HERO IMAGE SLIDER
// ==========================================

const slides = document.querySelectorAll(".header-img");

const prevButton = document.getElementById("prev-slide");
const nextButton = document.getElementById("next-slide");
const sliderDots = document.getElementById("slider-dots");

let currentSlide = 0;
let slideTimer;

function createSliderDots() {

    sliderDots.innerHTML = "";

    slides.forEach((slide, index) => {

        const dot = document.createElement("button");

        dot.className = "slider-dot";

        dot.type = "button";

        dot.setAttribute(
            "aria-label",
            `Go to slide ${index + 1}`
        );

        dot.addEventListener("click", () => {

            currentSlide = index;

            showSlide();

            restartSlider();

        });

        sliderDots.append(dot);

    });

}

function showSlide() {

    slides.forEach((slide, index) => {

        slide.classList.toggle(
            "active",
            index === currentSlide
        );

    });

    const dots = sliderDots.querySelectorAll(".slider-dot");

    dots.forEach((dot, index) => {

        dot.classList.toggle(
            "active",
            index === currentSlide
        );

    });

}

function nextSlide() {

    currentSlide = (currentSlide + 1) % slides.length;

    showSlide();

}

function previousSlide() {

    currentSlide =
        (currentSlide - 1 + slides.length) % slides.length;

    showSlide();

}

function startSlider() {

    if (slides.length < 2) return;

    slideTimer = setInterval(nextSlide, 5000);

}

function restartSlider() {

    clearInterval(slideTimer);

    startSlider();

}

if (slides.length > 0) {

    createSliderDots();

    showSlide();

    startSlider();

}

prevButton.addEventListener("click", () => {

    previousSlide();

    restartSlider();

});

nextButton.addEventListener("click", () => {

    nextSlide();

    restartSlider();

});


// 17. HORIZONTAL PRODUCT SCROLLING
// ==========================================

document.querySelectorAll(".scroll-btn").forEach(button => {

    button.addEventListener("click", () => {

        const container = document.getElementById(
            button.dataset.scroll
        );

        if (container) {

            container.scrollBy({
                left: 400,
                behavior: "smooth"
            });

        }

    });

});

document.querySelectorAll(".products").forEach(container => {

    container.addEventListener("wheel", event => {

        if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {

            event.preventDefault();

            container.scrollLeft += event.deltaY;

        }

    }, { passive: false });

});


// 18. MOBILE MENU
// ==========================================

const mobileMenuButton = document.getElementById("mobile-menu-btn");

const navBottom = document.getElementById("nav-bottom");

mobileMenuButton.addEventListener("click", () => {

    navBottom.classList.toggle("active");

});

navBottom.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navBottom.classList.remove("active");

    });

});


// 19. INITIALIZE APPLICATION
// ==========================================

function initializeApp() {

    renderProducts();

    renderWishlist();

    updateCart();

    console.log("Amazon Clone initialized successfully!");

}

initializeApp();
