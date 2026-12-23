let cart = [
    { name: "Laptop", price: 45000, quantity: 1 },
    { name: "Mouse", price: 400, quantity: 2 },
    { name: "Keyboard", price: 800, quantity: 1 },
    { name: "Headphones", price: 1200, quantity: 2 },
    { name: "USB Cable", price: 200, quantity: 3 }
];

let products = cart.map(item => {
    return {
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        total: item.price * item.quantity
    };
});

console.log("Shopping Cart Bill ");

products.forEach(item => {
    console.log(
        `Product: ${item.name}, Price: ₹${item.price}, Quantity: ${item.quantity}, Total: ₹${item.total}`
    );
});

let finalBill = products.reduce((total, item) => {
    return total + item.total;
}, 0);

console.log("\nFinal Bill: ₹" + finalBill);

let expensiveProducts = products.filter(item => item.price > 500);

console.log("Products Above ₹500 ");

expensiveProducts.forEach(item => {
    console.log(`${item.name} - ₹${item.price}`);
});