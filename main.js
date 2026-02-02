import './src/style.css'; 
import { products } from './src/products.js';

/* ==========================================
   1. ESTADO GLOBAL Y PERSISTENCIA
   ========================================== */
let cart = JSON.parse(localStorage.getItem('st_cart')) || [];
let user = JSON.parse(localStorage.getItem('st_user'));
let orders = JSON.parse(localStorage.getItem('st_orders')) || [];

/* ==========================================
   2. NOTIFICACIONES (TOASTS)
   ========================================== */
const notify = (text) => {
  const container = document.getElementById('notification-container');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${text}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    setTimeout(() => toast.remove(), 400);
  }, 3000);
};

/* ==========================================
   3. SISTEMA DE SESIÓN Y BIENVENIDA
   ========================================== */
document.getElementById('enter-btn').onclick = () => {
  const name = document.getElementById('login-name').value;
  const role = document.getElementById('login-role').value;
  if (!name) return alert("Por favor, ingresa tu nombre.");

  user = { 
    name, 
    role, 
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
    address: '',
    payment: 'Cash'
  };
  
  localStorage.setItem('st_user', JSON.stringify(user));
  showWelcome(name);
};

const showWelcome = (name) => {
  const modal = document.getElementById('welcome-modal');
  document.getElementById('welcome-text').innerText = `¡Hola, ${name}!`;
  modal.style.display = 'flex';
  
  // REQUERIMIENTO: DURACIÓN 3 SEGUNDOS
  setTimeout(() => {
    modal.style.opacity = '0';
    setTimeout(() => {
      modal.style.display = 'none';
      startApp();
    }, 500);
  }, 3000);
};

window.logout = () => {
  if (confirm("¿Cerrar sesión?")) {
    localStorage.removeItem('st_user');
    window.location.reload(); 
  }
};

window.toggleUserDropdown = () => {
  document.getElementById('user-dropdown').classList.toggle('active');
};

// Cerrar dropdown si haces clic fuera de la imagen
window.addEventListener('click', (e) => {
  if (!e.target.matches('.avatar-trigger')) {
    document.getElementById('user-dropdown')?.classList.remove('active');
  }
});

/* ==========================================
   4. BUSCADOR Y FILTRADO
   ========================================== */
window.searchProducts = () => {
  const term = document.getElementById('product-search').value.toLowerCase();
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(term) || 
    p.category.toLowerCase().includes(term)
  );
  renderGrid(filtered);
};

window.filterCategory = (cat) => {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.toggle('active', btn.innerText === cat);
  });
  const filtered = cat === 'All' ? products : products.filter(p => p.category === cat);
  renderGrid(filtered);
};

const renderGrid = (items) => {
  const grid = document.getElementById('dynamic-view');
  grid.innerHTML = items.map(p => `
    <div class="p-card" id="card-${p.id}">
      <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/150'">
      <div style="padding-top:10px;">
        <span class="category-badge">${p.category}</span>
        <h4>${p.name}</h4>
        <p class="price">$${p.price.toFixed(2)}</p>
        <button class="btn-main" onclick="addToCart(${p.id})">Add to order</button>
      </div>
    </div>
  `).join('');
};

/* ==========================================
   5. CARRITO Y PEDIDOS
   ========================================== */
window.toggleCart = () => {
  const modal = document.getElementById('cart-modal');
  modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
};

window.addToCart = (id) => {
  const p = products.find(prod => prod.id === id);
  if (p) {
    cart.push({ ...p, cartUid: Date.now() + Math.random() });
    
    // Animación de destello verde
    const card = document.getElementById(`card-${id}`);
    if(card) {
      card.classList.add('added-anim');
      setTimeout(() => card.classList.remove('added-anim'), 600);
    }
    
    notify(`¡${p.name} añadido al carrito!`);
    updateUI();
  }
};

window.removeFromCart = (uid) => {
  cart = cart.filter(item => item.cartUid !== uid);
  updateUI();
};

window.clearCart = () => {
  if (confirm("¿Vaciar todo el carrito?")) { cart = []; updateUI(); }
};

const updateUI = () => {
  localStorage.setItem('st_cart', JSON.stringify(cart));
  document.getElementById('cart-count').innerText = cart.length;
  
  const cartList = document.getElementById('cart-items');
  cartList.innerHTML = cart.length === 0 ? '<p style="text-align:center; color:#999; margin-top:20px;">Tu carrito está vacío</p>' : 
    cart.map(i => `
      <div class="cart-item">
        <span>${i.name}</span>
        <div>
          <span>$${i.price.toFixed(2)}</span>
          <button onclick="removeFromCart(${i.cartUid})" style="color:red; border:none; background:none; cursor:pointer; margin-left:10px; font-weight:bold;">✕</button>
        </div>
      </div>`).join('');

  const sub = cart.reduce((acc, i) => acc + i.price, 0);
  document.getElementById('grand-total').innerText = `$${(sub * 1.14).toFixed(2)}`;
};

window.confirmOrder = () => {
  if (cart.length === 0) return notify("El carrito está vacío.");
  
  const subTotal = cart.reduce((acc, i) => acc + i.price, 0);
  const order = {
    id: orders.length + 101,
    customer: user.name,
    total: subTotal * 1.14,
    status: 'Pending',
    date: new Date().toLocaleTimeString()
  };

  orders.push(order);
  localStorage.setItem('st_orders', JSON.stringify(orders));
  cart = [];
  updateUI();
  toggleCart();
  notify("¡Pedido realizado con éxito!");
};

/* ==========================================
   6. VISTAS SPA (PERFIL, ÓRDENES, ADMIN)
   ========================================== */
const renderProfile = () => {
  const grid = document.getElementById('dynamic-view');
  grid.innerHTML = `
    <div class="profile-card">
      <h3>Mi Perfil</h3>
      <div class="form-group">
        <label>Dirección de Envío</label>
        <input type="text" id="edit-address" value="${user.address || ''}" placeholder="Calle 10 #12-34">
      </div>
      <button class="btn-main" onclick="saveProfile()">Guardar Cambios</button>
    </div>`;
};

window.saveProfile = () => {
  user.address = document.getElementById('edit-address').value;
  localStorage.setItem('st_user', JSON.stringify(user));
  notify("Perfil actualizado.");
  showView('menu');
};

const renderMyOrders = () => {
  const myOrders = orders.filter(o => o.customer === user.name);
  const grid = document.getElementById('dynamic-view');
  grid.innerHTML = `<div style="grid-column: 1/-1">
    <h3>Mis Pedidos</h3>
    ${myOrders.length === 0 ? '<p>No has hecho pedidos.</p>' : myOrders.map(o => `
      <div class="p-card" style="display:flex; justify-content:space-between; margin-bottom:10px;">
        <span><strong>Pedido #${o.id}</strong> - ${o.date}</span>
        <span class="status-badge status-${o.status.toLowerCase()}">${o.status}</span>
      </div>`).join('')}
  </div>`;
};

// DASHBOARD ADMIN (OPCIÓN B)
const renderAdmin = () => {
  const grid = document.getElementById('dynamic-view');
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);
  
  grid.innerHTML = `
    <div class="admin-stats">
      <div class="stat-box"><h3>Ventas Totales</h3><h2>$${totalSales.toFixed(2)}</h2></div>
      <div class="stat-box"><h3>Pedidos</h3><h2>${orders.length}</h2></div>
    </div>
    <div style="grid-column: 1/-1">
      <h3>Gestión de Órdenes</h3>
      ${orders.map(o => `
        <div class="p-card" style="display:flex; justify-content:space-between; margin-bottom:10px;">
          <span>#${o.id} - ${o.customer} ($${o.total.toFixed(2)})</span>
          <select onchange="updateStatus(${o.id}, this.value)">
            <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="Cooking" ${o.status === 'Cooking' ? 'selected' : ''}>Cooking</option>
            <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
          </select>
        </div>`).join('')}
    </div>`;
};

window.updateStatus = (id, newStatus) => {
  orders = orders.map(o => o.id === id ? {...o, status: newStatus} : o);
  localStorage.setItem('st_orders', JSON.stringify(orders));
  notify(`Pedido #${id} actualizado.`);
  renderAdmin();
};

/* ==========================================
   7. ARRANQUE DE LA APP
   ========================================== */
window.showView = (view) => {
  const filters = document.getElementById('filter-section');
  if(filters) filters.style.display = (view === 'menu' ? 'flex' : 'none');

  if (view === 'menu') renderGrid(products);
  if (view === 'profile') renderProfile();
  if (view === 'my-orders') renderMyOrders();
  if (view === 'admin') renderAdmin();
};

const startApp = () => {
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('main-app').style.display = 'block';
  document.getElementById('display-name-drop').innerText = user.name;
  document.getElementById('user-avatar').src = user.avatar;
  
  if (user.role === 'admin') {
    document.getElementById('btn-admin').style.display = 'block';
  }
  
  showView('menu');
  updateUI();
};

document.getElementById('btn-menu').onclick = () => showView('menu');
document.getElementById('btn-my-orders').onclick = () => showView('my-orders');
document.getElementById('btn-admin').onclick = () => showView('admin');
document.getElementById('btn-orders-toggle').onclick = toggleCart;

if (user) startApp();