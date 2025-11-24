import axios from 'axios';
import { headers } from 'next/headers';

interface Line {
    id: number;
    product_odoo_id: number;
    quantity: number;
}

interface LocationData {
    warehouse_id: number;
    lines: Line[];
}

export interface CreateAccountInterface {
    name: string;
    phone?: string;
    mobile?: string;
    email: string;
    password: string;
    username: string;
    code: string;
    vat?: string;
    category_id?: number;
    street_name?: string;
    street_number?: string;
    street_number_2?: string;
    zip?: number;
    cfdi_usage?: string;
    l10n_mx_edi_fiscal_regime?: string;
}

export interface EmailCodeSendInterface {
    email: string;
}

export interface AddressInterface {
    street: string;
    number_street: string;
    neighborhood: string;
    zip_code: string;
    city: string;
    state: string;
    res_partner_id: number;
}

export interface ChangePasswordInterface {
    email: string;
    code: string;
    password: string;
}
export interface Products {
    product_id: number,
    img: string,
    uom_id: number,
    name: string,
    categoriaNombre?: string,
    categ_id: number,
    created_at: string;
    description: string;
    list_price: number;
}
export interface Category {
    categ_id: number,
    odoo_category_id: number;
    name: string;
    complete_name: string;
    odoo_parent_id: number;
    parent_path: string;
    description: string;
}

const api = axios.create({
    baseURL: 'http://127.0.0.1:3030',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache',
    },
});

export const createAccount = async (data: CreateAccountInterface) => {
    try {
        const response = await api.post('/auth/register', data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const sendEmailCode = async (data: EmailCodeSendInterface) => {
    try {
        const response = await api.post('/verification-code/send', data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const verifyToken = async (token: string) => {
    try {
        const response = await api.get('/auth/verify-token',
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const createAddress = async (data: AddressInterface) => {
    try {
        const response = await api.post('/address', data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getAddress = async (token: string) => {
    try {
        const response = await api.post(`/address/by-user`, { token });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const verifyRecaptcha = async (token: string) => {
    try {
        const response = await api.post('/verify-recaptcha', { token });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const verifyEmail = async (email: string) => {
    try {
        const response = await api.post('/auth/verify-email', { email });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const changePassword = async (data: ChangePasswordInterface) => {
    try {
        const response = await api.post('/auth/change-password', data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const logout = async (token: string) => {
    try {
        const response = await api.post('/auth/logout', { token });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const login = async (email: string, password: string) => {
    try {
        const response = await api.post('/auth/login', { email, password });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getProductsFromOdoo = async (token_odoo: string) => {
    try {
        const response = await api.get('/products/all', {
            headers: {
                Authorization: `Bearer ${token_odoo}`
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getProductsDB = async () => {
    try {
        const response = await api.get('/products/all-db');
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getProductById = async (product_id: number) => {
    try {
        const response = await api.get(`/products/${product_id}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}
export const searchProducts = async (searchTerm: string) => {
    try {
        const response = await api.get(`/products/search`, { params: { query: searchTerm } });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}
export const pagination = async (page: number = 1,limit:number=10,categ_id?:number) => {
    try {
        const response = await api.get(`/products/PaginationProducts`, { params: { page,limit,categ_id } });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}
export const searchCategories = async (searchTerm: string) => {
    try {
        const response = await api.get(`/products/searchCategories`, { params: { query: searchTerm } });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}
export const getProductsByCat = async (searchTerm: number) => {
    try {
        const response = await api.get(`/products/categ/${searchTerm}`);

        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getProductsByTag = async (tag: string) => {
    try {
        const response = await api.get(`/products/tag/${tag}`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getCategoriesDB = async () => {
    try {
        const response = await api.get('/products/all-cat');
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getLocationData = async () => {
    try {
        const response = await api.get('/stores/location');
        console.log(response.data, "data de ubicaciones desde requests")
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const nerbyStores = async (origin: string, destinations: string) => {
    try {
        const response = await api.get('/user/location', { params: { origin, destinations } });
        const data = response.data;
        let closestStore = null;
        let minDistance = Infinity;
        
        if (!data.rows || data.rows.length === 0) {
        console.error('Distance matrix api fallo', data)
        return
        }
        data.rows[0].elements.forEach((response: any, index: number) => {
            if(response.status ==="OK" && response.distance.value < minDistance){
                minDistance = response.distance.value;
                closestStore = data.destination_addresses[index];
            }
        })
        return {
            closestStore,
            minDistance
        };
    }
    catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}



export const putProduct = async (product_id: number, data: any) => {
    try {
        const response = await api.put(`/products/${product_id}`, data);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getWarehouse = async (token: string, product_oddo_id: number) => {
    try {
        const response = await api.get(`/almacen/`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'product_odoo_id': product_oddo_id
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getWarehouseInfo = async (token: string, stock_warehouse_id: number) => {
    try {
        const response = await api.get(`/almacen/`, {
            headers: {
                Authorization: `Bearer ${token}`,
                'stock_warehouse_id': stock_warehouse_id
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const setDeliveryType = async (token: string, delivery_type: string) => {
    try {
        const response = await api.post('/cart/delivery-type-web', { delivery_type }, { headers: { Authorization: `Bearer ${token}` } });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const postOdoo = async (tokenC: string, data: any) => {
    try {
        const response = await api.post('/ventas-odoo/postOdoo', { tokenC, data }, {
            headers: {
                Authorization: `Bearer ${tokenC}`
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

const cartLength = async (token: string) => {
    const cartItems = await getCart(token);
    localStorage.setItem("counter", cartItems.data.reduce((total: number, item: any) => total + item.product_uom_qty, 0))
}

export const createSaleOrderWeb = async (token: string, finish?: any) => {
    try {
        const response = await api.post('/cart/sale-order-web', { finish: finish }, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const createSaleOrderLineWeb = async (product_odoo_id: number, name: string, price_unit: number, tokenC: string, product_uom_qty: number,img:string[],color:string | null,colorName:string | null) => {
    try {
        const response = await api.post('/cart/sale-order-line-web', { product_odoo_id, name, price_unit, tokenC, product_uom_qty,img,color,colorName}, {
            headers: {
                Authorization: `Bearer ${tokenC}`
            }
        });
        cartLength(tokenC);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getCart = async (token: string) => {
    try {
        const response = await api.get('/cart/products', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const deleteItemCart = async (sale_order_line_id: number, token: string) => {
    try {
        const response = await api.delete(`/cart/deleteItemCart/`, {
            headers: {
                Authorization: `Bearer ${token}`
            },
            data: {
                sale_order_line_id
            }
        });
        cartLength(token);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getAllWarehouses = async () => {
    try {
        const response = await api.get('/stores/');
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const checkExistencesByWarehouse = async (token_odoo: string, data: LocationData) => {
    try {
        const response = await api.post('/almacen/existencesByWarehouse', data, {
            headers: {
                Authorization: `Bearer ${token_odoo}`
            }
        });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getSaleOrders = async (token: string) => {
    try {
        const response = await api.get('/cart/sale-orders', { headers: { Authorization: `Bearer ${token}` } });
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}

export const getColors = async () => {
    try {
        const response = await api.get(`/products/Colors`);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error) && error.response) {
            return error.response.data;
        }
        throw error;
    }
}