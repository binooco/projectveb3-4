const services = [
    { id: 1, category: "Смартфони", name: "Заміна дисплея", price: 1500 },
    { id: 2, category: "Смартфони", name: "Заміна акумулятора", price: 800 },
    { id: 3, category: "Ноутбуки", name: "Чистка від пилу", price: 500 },
    { id: 4, category: "Ноутбуки", name: "Ремонт плати", price: 2500 }
];

let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    renderServices(services);

    const filter = () => {
        const query = document.getElementById('search-input').value.toLowerCase();
        const cat = document.getElementById('category-filter').value;

        const filtered = services.filter(s => 
            s.name.toLowerCase().includes(query) &&
            (cat === 'all' || s.category === cat)
        );

        renderServices(filtered);
    };

    document.getElementById('search-input').oninput = filter;
    document.getElementById('category-filter').onchange = filter;
    document.getElementById('checkout-btn').onclick = generateReceipt;
});

function renderServices(data) {
    const container = document.getElementById('services-list');
    container.innerHTML = '';

    data.forEach(s => {
        const card = document.createElement('div');
        card.className = 'service-card';

        card.innerHTML = `
            <h3>${s.name}</h3>
            <p>Ціна: ${s.price} грн</p>
            <label>Кількість: 
                <input type="number" value="1" min="1" id="qty-${s.id}" class="qty-input">
            </label>
            <button class="add-btn" onclick="addToCart(${s.id})">
                Додати в замовлення
            </button>
        `;

        container.appendChild(card);
    });
}

window.addToCart = function(id) {
    const service = services.find(s => s.id === id);
    const qtyInput = document.getElementById(`qty-${id}`);
    const qty = parseInt(qtyInput.value);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity += qty;
        existingItem.totalItemPrice = existingItem.quantity * existingItem.price;
    } else {
        cart.push({
            ...service,
            quantity: qty,
            totalItemPrice: service.price * qty,
            cartId: Date.now()
        });
    }

    // Скидаємо кількість назад на 1
    qtyInput.value = 1;

    renderCart();
};

window.removeFromCart = function(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    renderCart();
};

function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('total-amount');

    if (cart.length === 0) {
        container.innerHTML = '<p class="empty-msg">Замовлення порожнє</p>';
        totalEl.innerText = '0';
        return;
    }

    container.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.totalItemPrice;

        const div = document.createElement('div');
        div.className = 'cart-item';

        div.innerHTML = `
            <span>${item.name} (x${item.quantity}) — ${item.totalItemPrice} грн</span>
            <button class="remove-btn" onclick="removeFromCart(${item.cartId})">✕</button>
        `;

        container.appendChild(div);
    });

    totalEl.innerText = total;
}

function generateReceipt() {
    if (cart.length === 0) return alert('Додайте хоча б одну послугу!');

    const receiptBlock = document.getElementById('receipt');
    const total = cart.reduce((sum, i) => sum + i.totalItemPrice, 0);

    receiptBlock.innerHTML = `
        <div class="receipt-box">
            <h4>КВИТАНЦІЯ МАЙСТЕРНІ</h4>
            <hr>
            ${cart.map(i => `<p>${i.name} x${i.quantity} = ${i.totalItemPrice} грн</p>`).join('')}
            <hr>
            <p style="font-size: 18px"><strong>РАЗОМ: ${total} грн</strong></p>
            <p style="text-align: center">Дякуємо!</p>
        </div>
    `;

    cart = [];
    renderCart();
}