export const getProductById = async (id) => {
    const response = await fetch(`https://fakestoreapi.com/products/${id}`);
    return response.json();
};