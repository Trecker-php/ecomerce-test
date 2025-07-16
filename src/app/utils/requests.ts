import { getCategoriesDB, getProductById, getProductsByCat, getProductsDB, Products, searchCategories } from "@/app/api/requests";
import { Category } from "@/app/api/requests";
interface categoryName {
    id: number
    odoo_category_id: number,
    name: string,
    parent_path: string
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
export const encontrarCategoria = (products: Products[], categories: Category[]
) => {
    return products.map(product => {
        const categoria = categories.find(cat => cat.odoo_category_id === product.categ_id);
        return {
            ...product,
            categoriaNombre: categoria ? categoria.name : 'Desconocido',
        };
    });
};

const categorias: { data: categoryName[] } = await getCategoriesDB();

export const getProductsFromCategory = async (id: number, collected: Products[] = [], filter: number[] | null = null, param?:string): Promise<Products[]> => {
    const maxId = Math.max(...categorias.data.map(c => c.odoo_category_id))
    const categoriesdata = categorias.data;
    let categoriaNombre = ""

       
    if (id > maxId) return collected;
    try {
        const categoriaactual = categorias.data.find(c => c.odoo_category_id === id)
        categoriaNombre = categoriaactual?.name || "";
        if (!filter) {
            const basePath = categoriaactual?.parent_path || '';
            filter = categoriesdata
                .filter(c => c.parent_path.startsWith(basePath))
                .map(c => c.odoo_category_id)
                .sort((a, b) => a - b);
        }
       if(categoriaNombre === param && collected.length > 0 ){
            collected=collected.filter((product) => product.categ_id === id)
            return collected;
        }
        if (filter.length === 0) return collected;

        const currentId = filter[0];
        const response = await getProductsByCat(currentId);

        const products: Products[] = response.data;
          

        const allProducts = [...collected, ...products];

        


        return await getProductsFromCategory(currentId, allProducts, filter.slice(1),param);

    } catch (error) {
        throw error;
    }
}