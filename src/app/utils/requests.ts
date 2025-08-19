import { getCategoriesDB, getProductById, getProductsByCat, getProductsDB, pagination, Products, searchProducts } from "@/app/api/requests";
import { Category } from "@/app/api/requests";
interface categoryName {
    id: number
    odoo_category_id: number,
    name: string,
    parent_path: string
}

interface pagination {
    products: Products[],
    total: number,
    limit: number,
    page: number,
    totalPages: number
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

export let paginationCategory = { page: 1, limit: 10, totalpages: 1, totalproducts: 1 };

export const getProductsFromCategory = async (id: number, collected: Products[] = [], filter: number[] | null = null, param?: string, page?: number, limit?: number, q?: any,stop:boolean=false): Promise<Products[]> => {
    const maxId = Math.max(...categorias.data.map(c => c.odoo_category_id))
    const categoriesdata = categorias.data;
    let categoriaNombre = ""
    if (id > maxId) return collected;
    try {

        const categoriaactual = categorias.data.find(c => c.odoo_category_id === id)
        categoriaNombre = categoriaactual?.name || "";
        if (q && !stop) {
            const productos = await searchProducts(q);
            collected = productos
            
            stop = true
        }
        if (!filter) {
            const basePath = categoriaactual?.parent_path || '';

            filter = categoriesdata
                .filter(c => c.parent_path.startsWith(basePath))
                .map(c => c.odoo_category_id)
                .sort((a, b) => a - b);
        }

        if (categoriaNombre === param && collected.length > 0) {
            collected = collected.filter((product) => product.categ_id === id)
            return collected;
        }

        if (filter.length === 0) return collected;
        console.log(filter,"filtros AVER")
        console.log(collected,"Paso2")

        const currentId = filter[0];
        // const response = await getProductsByCat(currentId);
        console.log(currentId,"CURRENT")

        const response = await pagination(page, limit, currentId);
        console.log(response, "response3")
        paginationCategory.limit = response.limit;

        paginationCategory.page = response.page;
        paginationCategory.totalpages = response.totalpages;
        paginationCategory.totalproducts = response.total;

        const products = response.data;
        console.log(products, "products4")

        const allProducts = [...collected, ...products];

        if (stop) {
            return collected;
        }

        return await getProductsFromCategory(currentId, allProducts, filter.slice(1), param, page, limit,stop);

    } catch (error) {
        throw error;
    }
}