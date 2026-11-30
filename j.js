document.addEventListener("DOMContentLoaded", function () {

    // ================= VARIABLES =================

    let header = document.querySelector(".header");
    let navbar = document.querySelector(".navbar");
    let navLinks = document.querySelector(".nav-links");
    let productGrid = document.querySelector(".product-grid");
    let productCards = Array.from(document.querySelectorAll(".product-card"));

    let cartItems = [];
    let isCartOpen = false;
    let isMenuOpen = false;

    // ================= VIP STYLE =================

    let vipStyle = document.createElement("style");

    vipStyle.textContent = `
        .vip-controls {
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 15px;
            flex-wrap: wrap;
            margin-bottom: 35px;
        }

        .vip-search, .vip-filter {
            background: #111313;
            color: #fff;
            border: 1px solid rgba(255,194,71,.4);
            border-radius: 5px;
            padding: 14px 18px;
            font-family: inherit;
            font-size: 13px;
            outline: none;
        }

        .vip-search {
            width: min(100%, 350px);
        }

        .vip-filter {
            min-width: 190px;
            cursor: pointer;
        }

        .vip-filter option {
            background: #111313;
            color: #fff;
        }

        .vip-cart-button {
            background: #ffc247;
            color: #090a0a;
            border: none;
            border-radius: 5px;
            padding: 12px 17px;
            cursor: pointer;
            font-family: inherit;
            font-weight: 800;
            transition: .3s;
        }

        .vip-cart-button:hover {
            background: #ffe09a;
            transform: translateY(-2px);
        }

        .vip-cart-count {
            display: inline-grid;
            place-items: center;
            min-width: 22px;
            height: 22px;
            padding: 0 5px;
            margin-left: 5px;
            border-radius: 50px;
            background: #090a0a;
            color: #ffc247;
            font-size: 11px;
        }

        .vip-menu-button {
            display: none;
            background: transparent;
            color: #ffc247;
            border: 1px solid #ffc247;
            border-radius: 4px;
            padding: 9px 12px;
            font-size: 20px;
            cursor: pointer;
        }

        .vip-toast {
            position: fixed;
            bottom: 25px;
            right: 25px;
            z-index: 5000;
            max-width: calc(100% - 40px);
            padding: 15px 22px;
            background: #171918;
            color: #fff;
            border: 1px solid #ffc247;
            border-radius: 6px;
            box-shadow: 0 10px 35px #0008;
            opacity: 0;
            transform: translateY(20px);
            pointer-events: none;
            transition: .3s;
        }

        .vip-toast.show {
            opacity: 1;
            transform: translateY(0);
        }

        .vip-overlay {
            position: fixed;
            inset: 0;
            z-index: 3000;
            display: none;
            justify-content: flex-end;
            background: rgba(0,0,0,.7);
            backdrop-filter: blur(5px);
        }

        .vip-overlay.open {
            display: flex;
        }

        .vip-cart-panel {
            width: min(440px, 100%);
            height: 100%;
            overflow-y: auto;
            padding: 30px 22px;
            background: #111313;
            border-left: 1px solid #ffc247;
            animation: vipSlideIn .3s ease;
        }

        .vip-cart-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            padding-bottom: 20px;
            border-bottom: 1px solid #38352b;
        }

        .vip-cart-header h2 {
            color: #ffc247;
            font-size: 23px;
        }

        .vip-close {
            background: transparent;
            color: #fff;
            border: 1px solid #555;
            border-radius: 4px;
            padding: 7px 12px;
            cursor: pointer;
        }

        .vip-cart-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 12px;
            padding: 18px 0;
            border-bottom: 1px solid #333;
        }

        .vip-cart-item h3 {
            font-size: 13px;
            margin-bottom: 5px;
        }

        .vip-cart-item p {
            color: #ffc247;
            font-size: 12px;
        }

        .vip-quantity {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .vip-quantity button {
            width: 28px;
            height: 28px;
            border: 1px solid #ffc247;
            background: transparent;
            color: #ffc247;
            border-radius: 4px;
            cursor: pointer;
        }

        .vip-remove {
            display: block;
            margin-top: 5px;
            padding: 0;
            background: transparent;
            color: #aaa;
            border: none;
            cursor: pointer;
            font-size: 11px;
        }

        .vip-cart-total {
            display: flex;
            justify-content: space-between;
            gap: 15px;
            margin-top: 25px;
            padding-top: 20px;
            border-top: 1px solid #ffc247;
            font-size: 15px;
        }

        .vip-cart-total strong {
            color: #ffc247;
        }

        .vip-empty, .vip-no-results {
            padding: 35px 10px;
            color: #ffc247;
            text-align: center;
        }

        .vip-checkout {
            width: 100%;
            margin-top: 22px;
            padding: 14px;
            background: #ffc247;
            color: #090a0a;
            border: none;
            border-radius: 4px;
            font-family: inherit;
            font-weight: 800;
            cursor: pointer;
        }

        .vip-checkout:disabled {
            opacity: .45;
            cursor: not-allowed;
        }

        .vip-top {
            position: fixed;
            right: 22px;
            bottom: 85px;
            z-index: 1500;
            width: 45px;
            height: 45px;
            border: 1px solid #ffc247;
            border-radius: 5px;
            background: #111313;
            color: #ffc247;
            font-size: 22px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transform: translateY(10px);
            transition: .3s;
        }

        .vip-top.visible {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .vip-reveal {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity .6s ease, transform .6s ease;
        }

        .vip-reveal.vip-visible {
            opacity: 1;
            transform: translateY(0);
        }

        @keyframes vipSlideIn {
            from {
                transform: translateX(30px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        @media (max-width: 720px) {
            .vip-menu-button {
                display: inline-block;
            }

            .vip-controls {
                align-items: stretch;
            }

            .vip-search, .vip-filter {
                width: 100%;
            }

            .nav-links.vip-mobile-closed {
                display: none;
            }

            .nav-links.vip-mobile-open {
                display: flex;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .vip-reveal, .vip-toast, .vip-top {
                transition: none;
            }
        }
    `;

    document.head.appendChild(vipStyle);

    // ================= NOTIFICATION =================

    let toast = document.createElement("div");

    toast.className = "vip-toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");

    document.body.appendChild(toast);

    let toastTimer;

    function showToast(message) {
        toast.textContent = message;
        toast.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(function () {
            toast.classList.remove("show");
        }, 2500);
    }

    // ================= MOBILE MENU =================

    if (navbar && navLinks) {
        let menuButton = document.createElement("button");

        menuButton.className = "vip-menu-button";
        menuButton.type = "button";
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-label", "Toggle navigation");
        menuButton.setAttribute("aria-expanded", "false");

        navbar.insertBefore(menuButton, navLinks);

        function updateMenu() {
            if (window.innerWidth <= 720) {
                navLinks.classList.toggle("vip-mobile-open", isMenuOpen);
                navLinks.classList.toggle("vip-mobile-closed", !isMenuOpen);

                menuButton.textContent = isMenuOpen ? "✕" : "☰";
                menuButton.setAttribute("aria-expanded", String(isMenuOpen));
            } else {
                navLinks.classList.remove(
                    "vip-mobile-open",
                    "vip-mobile-closed"
                );

                menuButton.textContent = "☰";
                menuButton.setAttribute("aria-expanded", "false");
            }
        }

        menuButton.addEventListener("click", function () {
            isMenuOpen = !isMenuOpen;
            updateMenu();
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                isMenuOpen = false;
                updateMenu();
            });
        });

        window.addEventListener("resize", updateMenu);
        updateMenu();
    }

    // ================= SHOPPING CART BUTTON =================

    let cartButton = document.createElement("button");

    cartButton.className = "vip-cart-button";
    cartButton.type = "button";
    cartButton.innerHTML = '🛒 Cart <span class="vip-cart-count">0</span>';
    cartButton.setAttribute("aria-label", "Open shopping cart");

    if (navbar) {
        let headerButton = navbar.querySelector(".header-btn");

        if (headerButton) {
            headerButton.insertAdjacentElement("beforebegin", cartButton);
        } else {
            navbar.appendChild(cartButton);
        }
    }

    // ================= CART PANEL =================

    let cartOverlay = document.createElement("div");

    cartOverlay.className = "vip-overlay";

    cartOverlay.innerHTML = `
        <section class="vip-cart-panel"
                 role="dialog"
                 aria-modal="true"
                 aria-label="Shopping cart">

            <div class="vip-cart-header">
                <h2>Your Shopping Cart</h2>
                <button class="vip-close" type="button">✕ Close</button>
            </div>

            <div class="vip-cart-items"></div>

            <div class="vip-cart-total">
                <span>Total</span>
                <strong class="vip-total-price">EGP 0.00</strong>
            </div>

            <button class="vip-checkout" type="button" disabled>
                Continue to Contact
            </button>
        </section>
    `;

    document.body.appendChild(cartOverlay);

    let cartPanel = cartOverlay.querySelector(".vip-cart-panel");
    let cartItemsContainer = cartOverlay.querySelector(".vip-cart-items");
    let cartTotal = cartOverlay.querySelector(".vip-total-price");
    let cartCount = cartButton.querySelector(".vip-cart-count");
    let closeCartButton = cartOverlay.querySelector(".vip-close");
    let checkoutButton = cartOverlay.querySelector(".vip-checkout");

    function openCart() {
        isCartOpen = true;
        cartOverlay.classList.add("open");
        document.body.style.overflow = "hidden";
        closeCartButton.focus();
    }

    function closeCart() {
        isCartOpen = false;
        cartOverlay.classList.remove("open");
        document.body.style.overflow = "";
        cartButton.focus();
    }

    cartButton.addEventListener("click", openCart);
    closeCartButton.addEventListener("click", closeCart);

    cartOverlay.addEventListener("click", function (event) {
        if (event.target === cartOverlay) {
            closeCart();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && isCartOpen) {
            closeCart();
        }
    });

    // ================= PRICE CALCULATOR =================

    function formatPrice(price) {
        return new Intl.NumberFormat("en-EG", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(price);
    }

    function getProductPrice(card) {
        let priceElement = card.querySelector(".product-bottom strong");

        if (!priceElement) {
            return 0;
        }

        let priceText = priceElement.textContent.replace(/,/g, "");
        let match = priceText.match(/[\d.]+/);

        return match ? Number(match[0]) : 0;
    }

    function calculateCartTotal() {
        let total = 0;

        cartItems.forEach(function (item) {
            // آلة حاسبة: سعر المنتج × الكمية
            let itemTotal = item.price * item.quantity;

            total += itemTotal;
        });

        return total;
    }

    function updateCart() {
        let totalQuantity = 0;

        cartItems.forEach(function (item) {
            totalQuantity += item.quantity;
        });

        cartCount.textContent = totalQuantity;

        // إعادة حساب الإجمالي بعد كل تغيير
        let totalPrice = calculateCartTotal();

        cartTotal.textContent = "EGP " + formatPrice(totalPrice);

        cartItemsContainer.innerHTML = "";

        if (cartItems.length === 0) {
            let emptyMessage = document.createElement("p");

            emptyMessage.className = "vip-empty";
            emptyMessage.textContent =
                "Your cart is empty. Explore our collection!";

            cartItemsContainer.appendChild(emptyMessage);
        }

        cartItems.forEach(function (item) {
            let itemRow = document.createElement("div");
            itemRow.className = "vip-cart-item";

            let details = document.createElement("div");
            let itemName = document.createElement("h3");
            let itemPrice = document.createElement("p");
            let removeButton = document.createElement("button");

            itemName.textContent = item.name;

            // حساب السعر الخاص بالمنتج حسب الكمية
            let itemTotal = item.price * item.quantity;

            itemPrice.textContent = "EGP " + formatPrice(itemTotal);

            removeButton.className = "vip-remove";
            removeButton.type = "button";
            removeButton.textContent = "Remove";

            removeButton.addEventListener("click", function () {
                cartItems = cartItems.filter(function (cartItem) {
                    return cartItem.id !== item.id;
                });

                updateCart();
                showToast("Product removed from cart");
            });

            details.append(itemName, itemPrice, removeButton);

            let quantityControls = document.createElement("div");
            quantityControls.className = "vip-quantity";

            let decreaseButton = document.createElement("button");
            decreaseButton.type = "button";
            decreaseButton.textContent = "−";
            decreaseButton.setAttribute("aria-label", "Decrease quantity");

            decreaseButton.addEventListener("click", function () {
                item.quantity--;

                if (item.quantity <= 0) {
                    cartItems = cartItems.filter(function (cartItem) {
                        return cartItem.id !== item.id;
                    });
                }

                updateCart();
            });

            let quantity = document.createElement("span");
            quantity.textContent = item.quantity;

            let increaseButton = document.createElement("button");
            increaseButton.type = "button";
            increaseButton.textContent = "+";
            increaseButton.setAttribute("aria-label", "Increase quantity");

            increaseButton.addEventListener("click", function () {
                item.quantity++;

                // تحديث السعر مباشرة عند الضغط على +
                updateCart();

                showToast(
                    item.name + " quantity: " + item.quantity
                );
            });

            quantityControls.append(
                decreaseButton,
                quantity,
                increaseButton
            );

            itemRow.append(details, quantityControls);
            cartItemsContainer.appendChild(itemRow);
        });

        checkoutButton.disabled = cartItems.length === 0;
    }

    function addToCart(card) {
        let nameElement = card.querySelector(".product-info h3");

        let name = nameElement
            ? nameElement.textContent.trim()
            : "Furniture item";

        let existingItem = cartItems.find(function (item) {
            return item.id === card;
        });

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cartItems.push({
                id: card,
                name: name,
                price: getProductPrice(card),
                quantity: 1
            });
        }

        updateCart();

        showToast(name + " added to your cart");
    }

    if (productGrid) {
        productGrid.querySelectorAll(".cart-link").forEach(function (link) {
            link.addEventListener("click", function (event) {
                event.preventDefault();

                let card = link.closest(".product-card");

                if (card) {
                    addToCart(card);
                }
            });
        });
    }

    checkoutButton.addEventListener("click", function () {
        if (cartItems.length > 0) {
            closeCart();

            let contactSection = document.querySelector("#contact");

            if (contactSection) {
                contactSection.scrollIntoView({
                    behavior: "smooth"
                });

                showToast(
                    "Your cart is ready. Contact the store to confirm your order."
                );
            }
        }
    });

    updateCart();

    // ================= SEARCH & FILTER =================

    if (productGrid) {
        let controls = document.createElement("div");
        controls.className = "vip-controls";

        let searchInput = document.createElement("input");

        searchInput.className = "vip-search";
        searchInput.type = "search";
        searchInput.placeholder = "Search furniture...";
        searchInput.setAttribute("aria-label", "Search furniture");

        let categoryFilter = document.createElement("select");

        categoryFilter.className = "vip-filter";
        categoryFilter.setAttribute("aria-label", "Filter by category");

        let allOption = document.createElement("option");

        allOption.value = "all";
        allOption.textContent = "All Categories";

        categoryFilter.appendChild(allOption);

        let categories = new Set();

        productCards.forEach(function (card) {
            let category = card.querySelector(".product-type");

            if (category) {
                categories.add(category.textContent.trim());
            }
        });

        categories.forEach(function (category) {
            let option = document.createElement("option");

            option.value = category.toLowerCase();
            option.textContent = category;

            categoryFilter.appendChild(option);
        });

        controls.append(searchInput, categoryFilter);

        productGrid.parentElement.insertBefore(controls, productGrid);

        let noResults = document.createElement("p");

        noResults.className = "vip-no-results";
        noResults.textContent = "No products found. Try another search.";
        noResults.hidden = true;

        productGrid.appendChild(noResults);

        function filterProducts() {
            let searchTerm = searchInput.value.trim().toLowerCase();
            let selectedCategory = categoryFilter.value;
            let visibleCount = 0;

            productCards.forEach(function (card) {
                let productName = card.textContent.toLowerCase();

                let categoryElement = card.querySelector(".product-type");

                let category = categoryElement
                    ? categoryElement.textContent.trim().toLowerCase()
                    : "";

                let matchesSearch = productName.includes(searchTerm);

                let matchesCategory =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                let shouldShow = matchesSearch && matchesCategory;

                card.hidden = !shouldShow;

                if (shouldShow) {
                    visibleCount++;
                }
            });

            noResults.hidden = visibleCount !== 0;
        }

        searchInput.addEventListener("input", filterProducts);
        categoryFilter.addEventListener("change", filterProducts);
    }

    // ================= BACK TO TOP =================

    let topButton = document.createElement("button");

    topButton.className = "vip-top";
    topButton.type = "button";
    topButton.textContent = "↑";
    topButton.setAttribute("aria-label", "Back to top");

    document.body.appendChild(topButton);

    topButton.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    window.addEventListener("scroll", function () {
        topButton.classList.toggle("visible", window.scrollY > 400);
    });

    // ================= SCROLL ANIMATIONS =================

    let revealElements = document.querySelectorAll(
        ".section-heading, .category-card, .product-card, " +
        ".benefit, .about-image, .about-content, .contact-info, " +
        ".map-container, .promo-content"
    );

    if ("IntersectionObserver" in window) {
        let revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("vip-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {
            element.classList.add("vip-reveal");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("vip-visible");
        });
    }

    // ================= HEADER EFFECT =================

    if (header) {
        window.addEventListener("scroll", function () {
            if (window.scrollY > 50) {
                header.style.boxShadow = "0 8px 30px rgba(0,0,0,.35)";
            } else {
                header.style.boxShadow = "none";
            }
        });
    }

    // ================= INITIALIZATION =================

    console.log("IKEA VIP experience initialized successfully.");

});