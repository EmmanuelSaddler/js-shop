import { getProducts } from "./products.js";
import { cart, addToCart, removeFromCart } from "./cart.js";

let products = [];

function updateCartCount() {
    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cart-count").textContent =
        count;
}

function filterByCategory(category) {

      if (category === "All") {
        renderProducts(products);
        return;
    }

    const filteredProducts = products.filter(
        product => product.category === category
    );

    renderProducts(filteredProducts);
    
}

function renderProducts(productArray) {

    const productGrid =
        document.getElementById("product-grid");

    productGrid.innerHTML = "";

    productArray.forEach(product => {

        const card =
            document.createElement("div");

        card.classList.add("product-card");

        const productName =
            document.createElement("h3");

        productName.textContent =
            product.title;

        const category =
            document.createElement("p");

        category.textContent =
            `Category: ${product.category}`;

        const price =
            document.createElement("p");

        price.textContent =
            `Price: $${product.price}`;

        const button =
            document.createElement("button");

        button.textContent =
            "Add to Cart";

        button.addEventListener("click", () => {
            try {
                addToCart(product);
                document.getElementById("error-message").textContent = "";
                updateCartCount();
                renderCart();
            }
            catch (error) {
                document.getElementById("error-message").textContent =
                    error.message;
            }
            finally {
                console.log("Add to cart attempt finished.");
            }
        });

        card.appendChild(productName);
        card.appendChild(category);
        card.appendChild(price);
        card.appendChild(button);

        productGrid.appendChild(card);
    });
}

function renderCart() {
    const cartItems =
        document.getElementById("cart-items");

    const cartTotal =
        document.getElementById("cart-total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const div =
            document.createElement("div");

        div.textContent =
            `${item.title} x${item.quantity} - $${item.price}`;

        const removeButton =
            document.createElement("button");

        removeButton.textContent =
            "Remove";

        removeButton.addEventListener("click", () => {

            removeFromCart(
                item.productName
            );

            renderCart();
            updateCartCount();
        });

        div.appendChild(removeButton);

        cartItems.appendChild(div);

        total +=
            item.price *
            item.quantity;
    });

    cartTotal.textContent =
        `Total: $${total.toFixed(2)}`;
}

function renderCategoryButtons() {

    const categoryContainer =
        document.getElementById("category-filters");

    const categories = [
        "All",
        ...new Set(
            products.map(
                product => product.category
            )
        )
    ];

    categories.forEach(category => {

        const button =
            document.createElement("button");

        button.textContent = category;

        button.addEventListener("click", () => {
            filterByCategory(category);
        });

        categoryContainer.appendChild(button);
    });
}

async function init() {
    products = await getProducts();

    console.log(products);

    renderCategoryButtons();
    renderProducts(products);
}

init();