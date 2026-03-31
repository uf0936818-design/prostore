// ========== USER AUTHENTICATION ==========
let user = JSON.parse(localStorage.getItem("user") || "null");

// Redirect to login if no user (except on login page)
if (!user && !window.location.href.includes("login.html")) {
  window.location.href = "login.html";
}

// ========== ORDER HISTORY SYSTEM ==========
function getOrders() {
  return JSON.parse(localStorage.getItem("orders") || "[]");
}

function saveOrder(order) {
  let orders = getOrders();
  orders.unshift(order);
  localStorage.setItem("orders", JSON.stringify(orders));
}

// ========== HELPER FUNCTIONS ==========
function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

// ========== UPDATE USER INFO ==========
function updateUserInfo() {
  let userInfo = document.getElementById("userInfo");
  if (userInfo && user) {
    userInfo.innerHTML = `👋 Hello, ${user.name}!<br>📧 ${user.email}`;
  }

  let profileInfo = document.getElementById("profileInfo");
  if (profileInfo && user) {
    let orderCount = getOrders().length;
    profileInfo.innerHTML = `
      <strong>👤 Name:</strong> ${user.name}<br><br>
      <strong>📧 Email:</strong> ${user.email}<br><br>
      <strong>🆔 Member ID:</strong> #${Math.floor(Math.random() * 10000)}<br><br>
      <strong>⭐ Member Since:</strong> ${new Date().getFullYear()}<br><br>
      <strong>📦 Total Orders:</strong> ${orderCount}
    `;
  }
}

// ========== NAVIGATION FUNCTIONS ==========
function showPage(page) {
  let pages = document.querySelectorAll(".page");
  if (pages.length === 0) return;
  
  pages.forEach(p => p.style.display = "none");
  let el = document.getElementById(page);
  if (el) el.style.display = "block";
  
  if (page === 'orders') {
    displayOrderHistory();
  }
}

function goCart() { 
  window.location.href = "cart.html"; 
}

function goHome() { 
  window.location.href = "index.html"; 
}

function logout() {
  localStorage.removeItem("user");
  localStorage.removeItem("cart");
  window.location.href = "login.html";
}

// ========== PRODUCT DATA (MORE PRODUCTS ADDED) ==========
const products = [
  // Electronics
  { name: "iPhone 15 Pro", price: 129900, category: "Electronics", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=200&fit=crop" },
  { name: "iPhone 15 Plus", price: 89900, category: "Electronics", img: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=200&fit=crop" },
  { name: "Samsung S24 Ultra", price: 134999, category: "Electronics", img: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&h=200&fit=crop" },
  { name: "Google Pixel 8", price: 75999, category: "Electronics", img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=200&fit=crop" },
  { name: "OnePlus 12", price: 64999, category: "Electronics", img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=300&h=200&fit=crop" },
  
  // Laptops & Computers
  { name: "MacBook Pro M3", price: 199900, category: "Laptops", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=200&fit=crop" },
  { name: "MacBook Air M2", price: 119900, category: "Laptops", img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=300&h=200&fit=crop" },
  { name: "Dell XPS 15", price: 185000, category: "Laptops", img: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=200&fit=crop" },
  { name: "HP Spectre", price: 145000, category: "Laptops", img: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=300&h=200&fit=crop" },
  { name: "Lenovo Legion", price: 159990, category: "Laptops", img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&h=200&fit=crop" },
  
  // Smartwatches
  { name: "Apple Watch Ultra", price: 89900, category: "Watches", img: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&h=200&fit=crop" },
  { name: "Apple Watch Series 9", price: 41900, category: "Watches", img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=300&h=200&fit=crop" },
  { name: "Samsung Galaxy Watch", price: 29999, category: "Watches", img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=300&h=200&fit=crop" },
  { name: "Garmin Fenix 7", price: 65999, category: "Watches", img: "https://images.unsplash.com/photo-1623998021446-45cd9b269b0f?w=300&h=200&fit=crop" },
  
  // Audio
  { name: "Sony WH-1000XM5", price: 29990, category: "Audio", img: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=300&h=200&fit=crop" },
  { name: "AirPods Pro 2", price: 24900, category: "Audio", img: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=200&fit=crop" },
  { name: "Bose QC45", price: 27990, category: "Audio", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=200&fit=crop" },
  { name: "JBL Flip 6", price: 9999, category: "Audio", img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop" },
  { name: "Boat Nirvana", price: 7999, category: "Audio", img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=200&fit=crop" },
  
  // Tablets
  { name: "iPad Pro 12.9", price: 119900, category: "Tablets", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=200&fit=crop" },
  { name: "iPad Air", price: 59900, category: "Tablets", img: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=200&fit=crop" },
  { name: "Samsung Tab S9", price: 72999, category: "Tablets", img: "https://images.unsplash.com/photo-1589739900243-4b52cd9dd104?w=300&h=200&fit=crop" },
  { name: "Xiaomi Pad 6", price: 26999, category: "Tablets", img: "https://images.unsplash.com/photo-1589739900243-4b52cd9dd104?w=300&h=200&fit=crop" },
  
  // Accessories
  { name: "Magic Keyboard", price: 18900, category: "Accessories", img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=200&fit=crop" },
  { name: "Logitech MX Master", price: 7999, category: "Accessories", img: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300&h=200&fit=crop" },
  { name: "Gaming Mouse", price: 4999, category: "Accessories", img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=300&h=200&fit=crop" },
  { name: "Mechanical Keyboard", price: 12990, category: "Accessories", img: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300&h=200&fit=crop" },
  { name: "Monitor 4K", price: 45990, category: "Accessories", img: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop" },
  
  // Gaming
  { name: "PS5 Console", price: 54999, category: "Gaming", img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300&h=200&fit=crop" },
  { name: "Xbox Series X", price: 49999, category: "Gaming", img: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=300&h=200&fit=crop" },
  { name: "Nintendo Switch", price: 29999, category: "Gaming", img: "https://images.unsplash.com/photo-1578303512597-81e6cc78ef1e?w=300&h=200&fit=crop" },
  { name: "Gaming Chair", price: 24999, category: "Gaming", img: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=300&h=200&fit=crop" },
  
  // Cameras
  { name: "Sony A7IV", price: 249990, category: "Cameras", img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=200&fit=crop" },
  { name: "Canon R6", price: 219990, category: "Cameras", img: "https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=300&h=200&fit=crop" },
  { name: "GoPro Hero 12", price: 45990, category: "Cameras", img: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?w=300&h=200&fit=crop" },
  { name: "DJI Osmo", price: 34990, category: "Cameras", img: "https://images.unsplash.com/photo-1506947411487-a56738267384?w=300&h=200&fit=crop" },
  
  // Home & Smart Devices
  { name: "Amazon Echo Dot", price: 4499, category: "Smart Home", img: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=300&h=200&fit=crop" },
  { name: "Google Nest Hub", price: 8999, category: "Smart Home", img: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=300&h=200&fit=crop" },
  { name: "Apple HomePod", price: 19900, category: "Smart Home", img: "https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=300&h=200&fit=crop" },
  { name: "Smart Bulb Pack", price: 2499, category: "Smart Home", img: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=300&h=200&fit=crop" }
];

// ========== LOAD PRODUCTS ==========
function loadProducts(list) {
  let productList = document.getElementById("productList");
  if (!productList) return;

  productList.innerHTML = "";
  
  if (list.length === 0) {
    productList.innerHTML = "<p style='text-align:center;'>No products found 😢</p>";
    return;
  }
  
  list.forEach((p) => {
    let d = document.createElement("div");
    d.className = "card";
    d.innerHTML = `
      <img src="${p.img}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/300x200?text=${p.name}'">
      <h3>${p.name}</h3>
      <p>₹${p.price.toLocaleString()}</p>
      <button onclick="addToCart('${p.name}',${p.price})">🛒 Add to Cart</button>
    `;
    productList.appendChild(d);
  });
}

// ========== SEARCH PRODUCTS ==========
function searchProduct() {
  let val = document.getElementById("search");
  if (!val) return;
  
  let searchTerm = val.value.toLowerCase();
  let filtered = products.filter(p => p.name.toLowerCase().includes(searchTerm) || p.category.toLowerCase().includes(searchTerm));
  loadProducts(filtered);
}

// ========== CART FUNCTIONS ==========
function addToCart(name, price) {
  let cart = getCart();
  let existingItem = cart.find(item => item.name === name);
  
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + 1;
    showPopup(`✨ ${name} quantity: ${existingItem.quantity}`);
  } else {
    cart.push({ name, price, quantity: 1 });
    showPopup(`🎉 ${name} added to cart!`);
  }
  
  saveCart(cart);
}

function removeFromCart(index) {
  let cart = getCart();
  let item = cart[index];
  cart.splice(index, 1);
  saveCart(cart);
  loadCartPage();
  showPopup(`🗑️ ${item.name} removed`);
}

function updateQuantity(index, change) {
  let cart = getCart();
  let item = cart[index];
  let newQty = (item.quantity || 1) + change;
  
  if (newQty <= 0) {
    removeFromCart(index);
  } else {
    item.quantity = newQty;
    saveCart(cart);
    loadCartPage();
  }
}

// ========== CART PAGE DISPLAY ==========
function loadCartPage() {
  let cartItems = document.getElementById("cartItems");
  let totalElement = document.getElementById("total");
  
  if (!cartItems) return;
  
  let cart = getCart();
  cartItems.innerHTML = "";
  
  if (cart.length === 0) {
    cartItems.innerHTML = `
      <div style="text-align: center; padding: 60px;">
        <h3>🛒 Your cart is empty</h3>
        <p style="margin-top: 10px;">Add some awesome products to get started!</p>
        <button onclick="goHome()" style="margin-top: 20px;">🛍️ Start Shopping</button>
      </div>
    `;
    if (totalElement) totalElement.innerText = "Total: ₹0";
    return;
  }
  
  let sum = 0;
  cart.forEach((item, i) => {
    let qty = item.quantity || 1;
    let itemTotal = item.price * qty;
    sum += itemTotal;
    
    let div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <span>₹${item.price.toLocaleString()} × ${qty}</span>
        <span style="color: #ffd700;">= ₹${itemTotal.toLocaleString()}</span>
      </div>
      <div class="cart-item-actions">
        <button onclick="updateQuantity(${i}, -1)">−</button>
        <span>${qty}</span>
        <button onclick="updateQuantity(${i}, 1)">+</button>
        <button onclick="removeFromCart(${i})" style="background: linear-gradient(135deg, #f093fb, #f5576c);">Remove</button>
      </div>
    `;
    cartItems.appendChild(div);
  });
  
  if (totalElement) totalElement.innerText = `Total: ₹${sum.toLocaleString()}`;
}

// ========== UPDATE CART BADGE ==========
function updateCartBadge() {
  let badge = document.getElementById("cartBadge");
  if (badge) {
    let cart = getCart();
    let totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    badge.innerText = totalItems;
  }
}

// ========== POPUP NOTIFICATION ==========
function showPopup(msg) {
  let p = document.getElementById("popup");
  if (!p) {
    let popup = document.createElement("div");
    popup.id = "popup";
    popup.className = "popup";
    popup.innerText = msg;
    document.body.appendChild(popup);
    p = popup;
  }
  
  p.innerText = msg;
  p.classList.add("show");
  setTimeout(() => p.classList.remove("show"), 2000);
}

// ========== GENERATE BILL HTML ==========
function generateBillHTML(order) {
  return `
    <div style="background: white; color: #333; padding: 30px; border-radius: 15px; max-width: 500px; margin: 20px auto;">
      <div style="text-align: center; border-bottom: 2px solid #667eea; padding-bottom: 20px; margin-bottom: 20px;">
        <h2 style="color: #667eea;">🛍️ PROSTORE</h2>
        <p style="color: #666;">Tax Invoice / Bill of Supply</p>
      </div>
      
      <div style="margin-bottom: 20px;">
        <p><strong>Order ID:</strong> ${order.orderId}</p>
        <p><strong>Date:</strong> ${order.date}</p>
        <p><strong>Customer:</strong> ${order.customerName}</p>
        <p><strong>Email:</strong> ${order.customerEmail}</p>
      </div>
      
      <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
        <tr style="background: #f0f0f0;">
          <th style="padding: 10px; text-align: left;">Item</th>
          <th style="padding: 10px; text-align: center;">Qty</th>
          <th style="padding: 10px; text-align: right;">Price</th>
          <th style="padding: 10px; text-align: right;">Total</th>
        </tr>
        ${order.items.map(item => `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px;">${item.name}</td>
            <td style="padding: 10px; text-align: center;">${item.quantity}</td>
            <td style="padding: 10px; text-align: right;">₹${item.price.toLocaleString()}</td>
            <td style="padding: 10px; text-align: right;">₹${(item.price * item.quantity).toLocaleString()}</td>
          </tr>
        `).join('')}
      </table>
      
      <div style="text-align: right; border-top: 2px solid #667eea; padding-top: 20px;">
        <p><strong>Subtotal:</strong> ₹${order.subtotal.toLocaleString()}</p>
        <p><strong>GST (18%):</strong> ₹${order.gst.toLocaleString()}</p>
        <p><strong>Shipping:</strong> ₹${order.shipping.toLocaleString()}</p>
        <h3><strong>Grand Total:</strong> ₹${order.grandTotal.toLocaleString()}</h3>
      </div>
      
      <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 12px;">
        <p>Thank you for shopping with ProStore!</p>
        <p>For any queries, contact: support@prostore.com</p>
      </div>
    </div>
  `;
}

// ========== CHECKOUT WITH BILL ==========
function checkout() {
  let cart = getCart();
  if (cart.length === 0) {
    showPopup("❌ Your cart is empty!");
    return;
  }
  
  let subtotal = cart.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  let gst = subtotal * 0.18;
  let shipping = subtotal > 50000 ? 0 : 499;
  let grandTotal = subtotal + gst + shipping;
  
  let order = {
    orderId: "ORD" + Math.floor(Math.random() * 1000000),
    date: new Date().toLocaleString(),
    customerName: user.name,
    customerEmail: user.email,
    items: JSON.parse(JSON.stringify(cart)),
    subtotal: subtotal,
    gst: gst,
    shipping: shipping,
    grandTotal: grandTotal,
    status: "Delivered"
  };
  
  saveOrder(order);
  localStorage.setItem("currentBill", JSON.stringify(order));
  showBillPopup(order);
  localStorage.removeItem("cart");
  updateCartBadge();
  
  if (window.location.href.includes("cart.html")) {
    setTimeout(() => loadCartPage(), 2000);
  }
}

// ========== SHOW BILL POPUP ==========
function showBillPopup(order) {
  let modal = document.createElement("div");
  modal.id = "billModal";
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.8);
    z-index: 9999;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow-y: auto;
    padding: 20px;
  `;
  
  let billContent = document.createElement("div");
  billContent.innerHTML = generateBillHTML(order);
  
  let buttonDiv = document.createElement("div");
  buttonDiv.style.cssText = "text-align: center; margin-top: 20px;";
  buttonDiv.innerHTML = `
    <button onclick="closeBillPopup()" style="margin: 10px; padding: 12px 24px;">Close</button>
    <button onclick="downloadBill()" style="margin: 10px; padding: 12px 24px; background: linear-gradient(135deg, #11998e, #38ef7d);">📥 Download Bill</button>
    <button onclick="viewOrderHistory()" style="margin: 10px; padding: 12px 24px; background: linear-gradient(135deg, #667eea, #764ba2);">📜 View Order History</button>
  `;
  
  billContent.appendChild(buttonDiv);
  modal.appendChild(billContent);
  document.body.appendChild(modal);
}

function closeBillPopup() {
  let modal = document.getElementById("billModal");
  if (modal) {
    modal.remove();
  }
  showPopup("✅ Thank you for shopping with ProStore!");
}

function downloadBill() {
  let order = JSON.parse(localStorage.getItem("currentBill"));
  if (!order) return;
  
  let billHTML = generateBillHTML(order);
  let printWindow = window.open('', '_blank');
  printWindow.document.write(`
    <html>
      <head>
        <title>Bill - ${order.orderId}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 20px; }
          @media print {
            button { display: none; }
          }
        </style>
      </head>
      <body>
        ${billHTML}
        <div style="text-align: center; margin-top: 20px;">
          <button onclick="window.print()">🖨️ Print Bill</button>
          <button onclick="window.close()">Close</button>
        </div>
      </body>
    </html>
  `);
  printWindow.document.close();
}

function viewOrderHistory() {
  closeBillPopup();
  if (window.location.href.includes("index.html") || window.location.href.endsWith("/")) {
    showPage('orders');
  } else {
    window.location.href = "index.html";
  }
}

// ========== DISPLAY ORDER HISTORY ==========
function displayOrderHistory() {
  let ordersContainer = document.getElementById("ordersList");
  if (!ordersContainer) return;
  
  let orders = getOrders();
  
  if (orders.length === 0) {
    ordersContainer.innerHTML = `
      <div style="text-align: center; padding: 60px; background: rgba(255,255,255,0.1); border-radius: 20px;">
        <h3>📦 No orders yet</h3>
        <p style="margin-top: 10px;">Start shopping to see your order history!</p>
        <button onclick="showPage('products')" style="margin-top: 20px;">🛍️ Start Shopping</button>
      </div>
    `;
    return;
  }
  
  ordersContainer.innerHTML = orders.map((order, index) => `
    <div style="background: rgba(255,255,255,0.1); border-radius: 15px; padding: 20px; margin-bottom: 20px; backdrop-filter: blur(10px);">
      <div style="display: flex; justify-content: space-between; flex-wrap: wrap; margin-bottom: 15px;">
        <div>
          <strong style="color: #ffd700;">Order ID:</strong> ${order.orderId}<br>
          <strong style="color: #ffd700;">Date:</strong> ${order.date}
        </div>
        <div>
          <span style="background: #10b981; padding: 5px 15px; border-radius: 20px; font-size: 12px;">${order.status}</span>
        </div>
      </div>
      
      <div style="margin: 15px 0;">
        ${order.items.map(item => `
          <div style="display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,0.1);">
            <span>${item.name} × ${item.quantity}</span>
            <span>₹${(item.price * item.quantity).toLocaleString()}</span>
          </div>
        `).join('')}
      </div>
      
      <div style="text-align: right; margin-top: 15px; padding-top: 15px; border-top: 1px solid rgba(255,255,255,0.2);">
        <p><strong>Subtotal:</strong> ₹${order.subtotal.toLocaleString()}</p>
        <p><strong>GST (18%):</strong> ₹${order.gst.toLocaleString()}</p>
        <p><strong>Shipping:</strong> ₹${order.shipping.toLocaleString()}</p>
        <h3 style="color: #ffd700;">Grand Total: ₹${order.grandTotal.toLocaleString()}</h3>
      </div>
      
      <div style="margin-top: 15px;">
        <button onclick="viewBillDetails('${order.orderId}')" style="padding: 8px 16px; font-size: 12px;">📄 View Bill</button>
      </div>
    </div>
  `).join('');
}

function viewBillDetails(orderId) {
  let orders = getOrders();
  let order = orders.find(o => o.orderId === orderId);
  if (order) {
    showBillPopup(order);
  }
}

// ========== INITIALIZE PAGE ==========
document.addEventListener("DOMContentLoaded", function() {
  updateUserInfo();
  
  if (document.getElementById("productList")) {
    loadProducts(products);
  }
  
  if (document.getElementById("cartItems")) {
    loadCartPage();
  }
  
  if (document.getElementById("ordersList")) {
    displayOrderHistory();
  }
  
  updateCartBadge();
  
  if (window.location.href.includes("index.html") || window.location.href.endsWith("/")) {
    setTimeout(() => {
      let dashboard = document.getElementById("dashboard");
      if (dashboard) {
        showPage('dashboard');
      }
    }, 100);
  }
});

// ========== GLOBAL FUNCTION DECLARATIONS ==========
window.showPage = showPage;
window.goCart = goCart;
window.goHome = goHome;
window.logout = logout;
window.addToCart = addToCart;
window.searchProduct = searchProduct;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.checkout = checkout;
window.closeBillPopup = closeBillPopup;
window.downloadBill = downloadBill;
window.viewOrderHistory = viewOrderHistory;
window.viewBillDetails = viewBillDetails;