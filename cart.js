import { getProducts } from "./products.js";

export const cart = [];

export function addToCart(product) {

    const existingItem = cart.find(
        item => item.title === product.title
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
}

export function removeFromCart(title) {

    const index = cart.findIndex(
        item => item.title === title
    );

    if (index !== -1) {
        cart.splice(index, 1);
    }
}

export function viewCart() {
    let total = 0;

    for (let item of cart) {
        console.log(
            `${item.productName} x${item.quantity} - $${item.price}`
        );

        total += item.price * item.quantity;
    }

    console.log(`Total: $${total.toFixed(2)}`);
}