(() => {
    const STORAGE_KEY = "firstTouchCart";
    let cart = [];

    try {
        cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        if (!Array.isArray(cart)) cart = [];
    } catch {
        cart = [];
    }

    const money = value => `${Number(value).toLocaleString("ru-RU")} ₽`;

    function save() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
        render();
    }

    function addToCart(id, size) {
        const product = (window.products || []).find(p => p.id === id);
        if (!product) return;

        const existing = cart.find(item => item.id === id && item.size === size);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image,
                size,
                quantity: 1
            });
        }

        save();
        openCart();
    }

    function render() {
        const items = document.getElementById("cartItems");
        const total = document.getElementById("cartTotal");
        const badge = document.getElementById("cartCount");

        if (!items) return;

        const quantity = cart.reduce((sum, item) => sum + item.quantity, 0);
        const sum = cart.reduce((value, item) => value + item.price * item.quantity, 0);

        if (badge) badge.textContent = quantity;
        if (total) total.textContent = money(sum);

        if (!cart.length) {
            items.innerHTML = '<p class="cart-empty">Здесь пока пусто.</p>';
            return;
        }

        items.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="">
                <div class="cart-item-info">
                    <strong>${item.name}</strong>
                    <p>Размер: ${item.size}</p>
                    <p>${money(item.price)} × ${item.quantity}</p>
                    <button class="remove-cart-item" data-index="${index}">
                        УДАЛИТЬ
                    </button>
                </div>
            </div>
        `).join("");

        items.querySelectorAll(".remove-cart-item").forEach(button => {
            button.addEventListener("click", () => {
                cart.splice(Number(button.dataset.index), 1);
                save();
            });
        });
    }

    function openCart() {
        document.getElementById("cartPanel")?.classList.add("active");
        document.getElementById("cartOverlay")?.classList.add("active");
    }

    function closeCart() {
        document.getElementById("cartPanel")?.classList.remove("active");
        document.getElementById("cartOverlay")?.classList.remove("active");
    }

    window.addToCart = addToCart;
    window.openCart = openCart;
    window.closeCart = closeCart;

    document.addEventListener("DOMContentLoaded", () => {
        document.getElementById("openCart")?.addEventListener("click", openCart);
        document.getElementById("closeCart")?.addEventListener("click", closeCart);
        document.getElementById("cartOverlay")?.addEventListener("click", closeCart);

        document.getElementById("checkout")?.addEventListener("click", () => {
            if (!cart.length) {
                alert("Корзина пуста.");
                return;
            }

            const order = cart.map(item =>
                `${item.name} | ${item.size} | ${item.quantity} шт.`
            ).join("\n");

            alert("СОСТАВ ЗАКАЗА:\n\n" + order +
                "\n\nИтого: " +
                money(cart.reduce((sum, item) => sum + item.price * item.quantity, 0)) +
                "\n\nДемонстрационное оформление. Оплата пока не подключена.");
        });

        render();
    });
})();
