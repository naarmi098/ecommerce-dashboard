
// ======================================
// SHOP EASE - MAIN JAVASCRIPT
// ======================================

// PRODUCTS
const products = [
    {
        name: "HP Laptop",
        category: "Electronics",
        price: 65000,
        quantity: 10,
        icon: "💻"
    },
    {
        name: "Samsung Smartphone",
        category: "Electronics",
        price: 35000,
        quantity: 15,
        icon: "📱"
    },
    {
        name: "Wireless Headphones",
        category: "Accessories",
        price: 4500,
        quantity: 20,
        icon: "🎧"
    },
    {
        name: "Nike Shoes",
        category: "Fashion",
        price: 5000,
        quantity: 12,
        icon: "👟"
    },
    {
        name: "Smart Watch",
        category: "Accessories",
        price: 8000,
        quantity: 8,
        icon: "⌚"
    },
    {
        name: "Cotton T-Shirt",
        category: "Fashion",
        price: 1500,
        quantity: 25,
        icon: "👕"
    }
];

// ORDERS
const defaultOrders = [
    {
        id: "ORD001",
        customer: "John Smith",
        product: "HP Laptop",
        amount: 65000,
        status: "Completed"
    },
    {
        id: "ORD002",
        customer: "Mary James",
        product: "Samsung Smartphone",
        amount: 35000,
        status: "Pending"
    },
    {
        id: "ORD003",
        customer: "David Peter",
        product: "Nike Shoes",
        amount: 5000,
        status: "Completed"
    },
    {
        id: "ORD004",
        customer: "Sarah Jane",
        product: "Wireless Headphones",
        amount: 4500,
        status: "Cancelled"
    },
    {
        id: "ORD005",
        customer: "James Brown",
        product: "Smart Watch",
        amount: 8000,
        status: "Pending"
    }
];

// Load saved orders from browser storage
let orders;

try {
    const savedOrders = localStorage.getItem("shopEaseOrders");
    orders = savedOrders ? JSON.parse(savedOrders) : defaultOrders;
    
    if (!Array.isArray(orders)) {
        orders = defaultOrders;
    }
} catch (error) {
    orders = defaultOrders;
}

// CUSTOMERS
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

// FORMAT MONEY
function formatMoney(amount) {
    return "KSh " + Number(amount).toLocaleString();
}

// SAVE ORDERS
function saveOrders() {
    localStorage.setItem("shopEaseOrders", JSON.stringify(orders));
}

// SAFELY DISPLAY TEXT
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}

// ======================================
// DISPLAY ORDERS
// ======================================

function displayOrders() {
    const ordersList = document.getElementById("orders-list");
    const recentOrders = document.getElementById("recent-orders");

    const rows = orders.map(order => `
        <tr>
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer)}</td>
            <td>${escapeHTML(order.product)}</td>
            <td>${formatMoney(order.amount)}</td>
            <td>
                <span class="status ${order.status.toLowerCase()}">
                    ${escapeHTML(order.status)}
                </span>
            </td>
            <td>
                <button class="edit-btn"
                    data-action="edit"
                    data-id="${escapeHTML(order.id)}">
                    Edit
                </button>

                <button class="delete-btn"
                    data-action="delete"
                    data-id="${escapeHTML(order.id)}">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");

    if (ordersList) {
        ordersList.innerHTML = rows ||
            '<tr><td colspan="6">No orders available.</td></tr>';
    }

    if (recentOrders) {
        recentOrders.innerHTML = rows ||
            '<tr><td colspan="6">No orders available.</td></tr>';
    }
}

// ======================================
// EDIT ORDER
// ======================================

const editForm = document.getElementById("edit-order-form");
const editSection = document.getElementById("edit-order-section");
const cancelEditBtn = document.getElementById("cancel-edit-btn");

// Open edit form
function editOrder(orderId) {
    const order = orders.find(item => item.id === orderId);

    if (!order) {
        alert("Order not found.");
        return;
    }

    document.getElementById("edit-order-id").value = order.id;
    document.getElementById("edit-customer").value = order.customer;
    document.getElementById("edit-product").value = order.product;
    document.getElementById("edit-amount").value = order.amount;
    document.getElementById("edit-status").value = order.status;

    editSection.hidden = false;
    editSection.scrollIntoView({ behavior: "smooth" });
}

// Save edited order
if (editForm) {
    editForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const orderId = document.getElementById("edit-order-id").value;

        const order = orders.find(item => item.id === orderId);

        if (!order) {
            alert("Order not found.");
            return;
        }

        const customer = document.getElementById("edit-customer").value.trim();
        const product = document.getElementById("edit-product").value.trim();
        const amount = Number(document.getElementById("edit-amount").value);
        const status = document.getElementById("edit-status").value;

        if (!customer || !product || !Number.isFinite(amount) || amount <= 0) {
            alert("Please enter valid order details.");
            return;
        }

        order.customer = customer;
        order.product = product;
        order.amount = amount;
        order.status = status;

        saveOrders();
        displayOrders();

        editForm.reset();
        editSection.hidden = true;

        alert("Order updated successfully!");
    });
}

// Cancel editing
if (cancelEditBtn) {
    cancelEditBtn.addEventListener("click", function() {
        editForm.reset();
        editSection.hidden = true;
    });
}

// ======================================
// DELETE ORDER
// ======================================

function deleteOrder(orderId) {
    const confirmed = confirm(
        "Are you sure you want to delete this order?"
    );

    if (!confirmed) {
        return;
    }

    orders = orders.filter(order => order.id !== orderId);

    saveOrders();
    displayOrders();

    if (editSection) {
        editSection.hidden = true;
    }

    alert("Order deleted successfully!");
}

// Handle Edit and Delete button clicks
const ordersList = document.getElementById("orders-list");

if (ordersList) {
    ordersList.addEventListener("click", function(event) {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const orderId = button.dataset.id;

        if (button.dataset.action === "edit") {
            editOrder(orderId);
        }

        if (button.dataset.action === "delete") {
            deleteOrder(orderId);
        }
    });
}

// ======================================
// DISPLAY PRODUCTS
// ======================================

function displayProducts(items) {
    const productList = document.getElementById("product-list");

    if (!productList) return;

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<p>No products found.</p>";
        return;
    }

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <div class="product-image">${escapeHTML(product.icon)}</div>
                <h3>${escapeHTML(product.name)}</h3>
                <p>${escapeHTML(product.category)}</p>
                <strong>${formatMoney(product.price)}</strong>
                <p>Quantity: ${product.quantity ?? "Not specified"}</p>
            </div>
        `;
    });
}

// PRODUCT SEARCH AND FILTER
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

const productSearch = document.getElementById("product-search");
const categoryFilter = document.getElementById("category-filter");

if (productSearch) {
    productSearch.addEventListener("input", filterProducts);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterProducts);
}

// ======================================
// ADD PRODUCT
// ======================================

const productForm = document.getElementById("product-form");
const showFormBtn = document.getElementById("show-form-btn");
const cancelFormBtn = document.getElementById("cancel-form-btn");
const productFormSection = document.getElementById("product-form-section");

if (showFormBtn && productFormSection) {
    showFormBtn.addEventListener("click", function() {
        productFormSection.hidden = false;
        productForm.reset();
    });
}

if (cancelFormBtn && productFormSection) {
    cancelFormBtn.addEventListener("click", function() {
        productForm.reset();
        productFormSection.hidden = true;
    });
}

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

        products.push({
            name,
            category,
            price,
            quantity,
            icon: "📦"
        });

        displayProducts(products);

        const total = document.getElementById("product-total");

        if (total) {
            total.textContent = `${products.length} Products`;
        }

        productForm.reset();
        productFormSection.hidden = true;

        alert("Product added successfully!");
    });
}

// ======================================
// DISPLAY CUSTOMERS
// ======================================

function displayCustomers() {
    const customersList = document.getElementById("customers-list");

    if (!customersList) return;

    customersList.innerHTML = customers.map(customer => `
        <tr>
            <td>${escapeHTML(customer.name)}</td>
            <td>${escapeHTML(customer.email)}</td>
            <td>${escapeHTML(customer.location)}</td>
            <td>${customer.orders}</td>
        </tr>
    `).join("");
}

// ======================================
// INITIAL DISPLAY
// ======================================

displayOrders();
displayProducts(products);
displayCustomers();

const productTotal = document.getElementById("product-total");

if (productTotal) {
    productTotal.textContent = `${products.length} Products`;
}
