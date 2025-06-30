import { getCategoriesDB, getProductById, getProductsByCat, Products, searchCategories } from "@/app/api/requests";
import { Category } from "@/app/api/requests";
interface categoryName{
    id: number;
    name: string;
}

export async function validateToken(url: string, token: string): Promise<any> {
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token }),
        });

        const data = await response.json();
        return data.success;
    } catch (error) {
        console.error('Error validating token:', error);
        return false;
    }
}
//ENCONTRAR EL NOMBRE DE LAS CATEOGRIAS 
export const encontrarCategoria = (products: Products[], categories: Category[]
) => {
return products.map(product => {
    const categoria = categories.find(cat => cat.categ_id === product.categ_id);
    return {
...product,
categoriaNombre: categoria ? categoria.name : 'Desconocido',
    };
  });
};


//FUNCION RECURSIVA DEPENDIENDO DEL NUMERO DE CATEGORIA
const categorias : { data: categoryName[] } =await getCategoriesDB();



export const getProductsFromCategory = async (id: number,collected: Products[] = []): Promise<Products[]> => {
if (id <= 0) return collected; 
try {

    const response = await getProductsByCat(id);
    console.log("Respuesta de la ", response);
    const products: Products[] = response.data;

    const allProducts = [...collected, ...products];

    return await getProductsFromCategory(id - 1, allProducts); 

} catch (error) {
throw error;
}
};