# 🍴 SwiftTail | Premium Delivery Experience

**SwiftTail** is a high-performance **Single Page Application (SPA)** designed to provide a sleek, "premium" food ordering experience. This project showcases a modern UI, real-time feedback, and a complete end-to-end delivery workflow from customer login to administrative management.

---

## 🚀 Key Features

### 👤 Customer Experience
* **Role-Based Access**: Specialized interfaces for both Customers and Administrators.
* **3-Second Welcome Experience**: A custom animated welcome modal that greets users upon login.
* **Dynamic Menu & Search**: Real-time product filtering by category and an instant search bar for finding specific items.
* **Profile Management**: Dedicated section to edit delivery addresses and view payment methods.
* **Smart Avatar Dropdown**: A mini-window that appears when clicking the user's avatar, allowing for a quick and secure logout.
* **Side-Drawer Cart**: A professional sliding cart with individual item removal and automated tax (14%) calculation.

### 🛠️ Administrative Dashboard
* **Sales Analytics**: View total revenue generated and the total number of orders at a glance.
* **Live Order Control**: Real-time status management (Pending, Cooking, Delivered) to keep customers updated.

### ⚡ Technical Highlights & UX
* **Visual Confirmation**: "Flash-Green" animation on product cards providing instant feedback when an item is added.
* **Toast Notifications**: Floating alerts to confirm user actions without interrupting the flow.
* **Data Persistence**: Integrated with `localStorage` to ensure sessions, carts, and order history survive page refreshes.
* **Smooth Scrolling**: Implemented `scroll-behavior: smooth` for a fluid navigation experience.

---

## 🛠️ Tech Stack

* **Frontend**: HTML5, CSS3 (Modern Flexbox/Grid), JavaScript (ES6+).
* **Build Tool**: [Vite](https://vitejs.dev/).
* **Package Manager**: [Yarn](https://yarnpkg.com/).
* **Avatars**: Dynamic SVG generation via the DiceBear API.

---

