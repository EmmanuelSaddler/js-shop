export async function getProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new Error(
                "Can't load products."
            );
        }

        const data = await response.json();

        return data.products;
    } catch (error) {
        console.error(error);

        return [];
    }
}