import { products } from "./products.js";

export const cart = [];

export function addToCart(productName) {
    const product = products.find(
        item => item.productName === productName
    );

    if (!product) {
        throw new Error("Product not found.");
    }

    if (!product.inStock) {
        throw new Error(`${productName} is out of stock.`);
    }

    cart.push(product);
}

export function viewCart() {
  let total = 0;

  for (let item of cart) {
    console.log(`${item.productName} - $${item.price}`);
    total += item.price;
  }

  console.log(`Total: $${total.toFixed(2)}`);
}


