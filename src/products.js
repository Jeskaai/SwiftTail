const getImg = (name) => new URL(`./assets/menu/${name}`, import.meta.url).href;

export const products = [
    { id: 1, name: "Classic Beef Burger", price: 8.99, category: "Burgers", image: getImg("1.jpg") },
    { id: 2, name: "Double Bacon Melt", price: 12.50, category: "Burgers", image: getImg("2.jpg") },
    { id: 3, name: "Golden Fries", price: 3.99, category: "Sides", image: getImg("3.jpg") },
    { id: 4, name: "Cola Zero", price: 2.50, category: "Drinks", image: getImg("4.jpg") },
    { id: 5, name: "Donut Box", price: 6.00, category: "Desserts", image: getImg("5.jpg") },
    { id: 6, name: "Pepperoni Slice", price: 4.50, category: "Pizza", image: getImg("6.jpg") },
    { id: 7, name: "Swift Combo", price: 15.99, category: "Burgers", image: getImg("7.jpg") }
];