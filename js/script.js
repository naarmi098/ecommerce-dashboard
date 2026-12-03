
/* =========================
   1. PRODUCT DATA
========================= */

const products = [
    {
        name: "HP Laptop",
        category: "Electronics",
        price: 65000,
        icon: "💻"
    },
    {
        name: "Samsung Smartphone",
        category: "Electronics",
        price: 35000,
        icon: "📱"
    },
    {
        name: "Wireless Headphones",
        category: "Accessories",
        price: 4500,
        icon: "🎧"
    },
    {
        name: "Nike Shoes",
        category: "Fashion",
        price: 5000,
        icon: "👟"
    },
    {
        name: "Smart Watch",
        category: "Accessories",
        price: 8000,
        icon: "⌚"
    },
    {
        name: "Cotton T-Shirt",
        category: "Fashion",
        price: 1500,
        icon: "👕"
    }
];


/* =========================
   2. ORDER DATA
========================= */

const orders = [
    {
        id: "#ORD001",
        customer: "John Smith",
        product: "HP Laptop",
        amount: 65000,
        status: "Completed"
    },
    {
        id: "#ORD002",
        customer: "Mary James",
        product: "Samsung Smartphone",
        amount: 35000,
        status: "Pending"
    },
    {
        id: "#ORD003",
        customer: "David Peter",
        product: "Nike Shoes",
        amount: 5000,
        status: "Completed"
    },
    {
        id: "#ORD004",
        customer: "Sarah Jane",
        product: "Wireless Headphones",
        amount: 4500,
        status: "Cancelled"
    },
    {
        id: "#ORD005",
        customer: "James Brown",
        product: "Smart Watch",
        amount: 8000,
        status: "Pending"
    }
];


/* =========================
   3. CUSTOMER DATA
========================= */

const customers = [
    {
        name: "John Smith",
        email: "john@gmail.com",
        location: "Nairobi",
        orders: 5
    },
    {
        name: "Mary James",
        email: "mary@gmail.com",
        location: "Mombasa",
        orders: 3
    },
    {
        name: "David Peter",
        email: "david@gmail.com",
        location: "Kisumu",
        orders: 2
    },
    {
        name: "Sarah Jane",
        email: "sarah@gmail.com",
        location: "Nakuru",
        orders: 4
    },
    {
        name: "James Brown",
        email: "james@gmail.com",
        location: "Eldoret",
        orders: 1
    }
];


/* =========================
   4. MONEY FORMAT
========================= */

function formatMoney(amount) {
    return "KSh " + amount.toLocaleString("en-KE");
}


/* =========================
   5. DISPLAY PRODUCTS
========================= */

function displayProducts(items) {

    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML =
            '<p class="empty-message">No products found.</p>';
        return;
    }

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">${product.icon}</div>
            <h3>${product.name}</h3>
            <p>${product.category}</p>
            <strong>${formatMoney(product.price)}</strong>
        `;

        productList.appendChild(card);

    });
}


/* =========================
   6. PRODUCT SEARCH
========================= */

const searchInput = document.getElementById("product-search");

if (searchInput) {

    searchInput.addEventListener("input", filterProducts);

}


/* =========================
   7. CATEGORY FILTER
========================= */

const categoryFilter = document.getElementById("category-filter");

if (categoryFilter) {

    categoryFilter.addEventListener("change", filterProducts);

}


function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayProducts(filteredProducts);

}


/* =========================
   8. DISPLAY ORDERS
========================= */

function displayOrders() {

    const orderList = document.getElementById("orders-list");

    const recentOrders = document.getElementById("recent-orders");

    const rows = orders.map(order => `

        <tr>
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>${formatMoney(order.amount)}</td>
            <td>
                <span class="status ${order.status}">
                    ${order.status}
                </span>
            </td>
        </tr>

    `).join("");

    if (orderList) {
        orderList.innerHTML = rows;
    }

    if (recentOrders) {
        recentOrders.innerHTML = orders.slice(0, 3).map(order => `

            <tr>
                <td>${order.id}</td>
                <td>${order.customer}</td>
                <td>${order.product}</td>
                <td>${formatMoney(order.amount)}</td>
                <td>
                    <span class="status ${order.status}">
                        ${order.status}
                    </span>
                </td>
            </tr>

        `).join("");
    }

}


/* =========================
   9. DISPLAY CUSTOMERS
========================= */

function displayCustomers() {

    const customerList = document.getElementById("customers-list");

    if (!customerList) return;

    customerList.innerHTML = customers.map(customer => `

        <tr>
            <td>${customer.name}</td>
            <td>${customer.email}</td>
            <td>${customer.location}</td>
            <td>${customer.orders}</td>
        </tr>

    `).join("");

}


/* =========================
   10. LOAD PAGE DATA
========================= */

displayProducts(products);

displayOrders();

displayCustomers();

console.log("ShopEase Dashboard loaded successfully!");

/* ADD PRODUCT FORM */

const productForm = document.getElementById("product-form");
const showFormBtn = document.getElementById("show-form-btn");
const cancelFormBtn = document.getElementById("cancel-form-btn");
const formSection = document.getElementById("product-form-section");

// Show form
if (showFormBtn) {
    showFormBtn.addEventListener("click", () => {
        formSection.hidden = false;
        productForm.reset();
    });
}

// Hide form
if (cancelFormBtn) {
    cancelFormBtn.addEventListener("click", () => {
        formSection.hidden = true;
        productForm.reset();
    });
}

// Save new product
if (productForm) {
    productForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("product-name").value.trim();
        const category = document.getElementById("product-category").value;
        const price = Number(document.getElementById("product-price").value);
        const quantity = Number(document.getElementById("product-quantity").value);

        if (!name || !category || price <= 0 || quantity < 0) {
            alert("Please enter valid product information.");
            return;
        }

        const newProduct = {
            name: name,
            category: category,
            price: price,
            quantity: quantity,
            icon: "📦"
        };

        products.push(newProduct);

        displayProducts(products);
        updateProductCount();

        productForm.reset();
        formSection.hidden = true;

        alert("Product added successfully!");
    });
}

// Display products
function displayProducts(items) {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML =
            '<p class="empty-message">No products found.</p>';
        return;
    }

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <div class="product-image">${product.icon}</div>
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <strong>${formatMoney(product.price)}</strong>
                <p>Quantity: ${product.quantity ?? "Not specified"}</p>
            </div>
        `;
    });
}

// Search and filter together
function filterProducts() {
    const searchInput = document.getElementById("product-search");
    const categoryFilter = document.getElementById("category-filter");

    if (!searchInput || !categoryFilter) return;

    const searchValue = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    const filteredProducts = products.filter(product => {
        const matchesName = product.name.toLowerCase().includes(searchValue);
        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesName && matchesCategory;
    });

    displayProducts(filteredProducts);
}

if (document.getElementById("product-search")) {
    document.getElementById("product-search")
        .addEventListener("input", filterProducts);

    document.getElementById("category-filter")
        .addEventListener("change", filterProducts);
}

// Update product count
function updateProductCount() {
    const total = document.getElementById("product-total");

    if (total) {
        total.textContent = `${products.length} Products`;
    }
}

// Initial display
displayProducts(products);
updateProductCount();

