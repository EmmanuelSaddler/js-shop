import { products } from "./products.js";
import { cart, addToCart } from "./cart.js";

function updateCartCount() {
    document.getElementById("cart-count").textContent = cart.length;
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
            product.productName;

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
                addToCart(product.productName);

                document.getElementById("error-message").textContent = "";

                updateCartCount();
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

filterByCategory("Clothing");

renderCategoryButtons();
renderProducts(products);

console.log("Product:", products);