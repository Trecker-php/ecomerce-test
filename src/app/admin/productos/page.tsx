'use client'

import React, { useEffect, useState } from 'react';
import { PencilIcon } from '@heroicons/react/24/solid';
import Navbar from '../components/navbar';
import { ArrowDownIcon } from '@heroicons/react/24/outline';
import { getProductsDB, getProductsFromOdoo, putProduct } from '@/app/api/requests';
import { getCookie } from 'cookies-next';
import AlertModal from '@/app/components/alert/AlertModal';

const EditProductPage = () => {
    const [products, setProducts] = useState<any[]>([]); // Idealmente deberías crear una interfaz para el tipo de producto
    const [isLoading, setIsLoading] = useState(false);
    const [isAlertOpen, setIsAlertOpen] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    const [product, setProduct] = useState({
        name: '',
        default_code: '',
        list_price: '',
        uom_id: '',
        categ_id: '',
        odoo_id: '',
        barcode: '',
        product_id: '',
    });

    // Sirve para cargar los datos al principio
    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);

            const productsFromDB = await getProductsDB();
            if (Array.isArray(productsFromDB.data)) {
                setProducts(productsFromDB.data);

                setIsLoading(false);
                setIsAlertOpen(true);
                setAlertMessage("Productos sincronizados correctamente");
            }
            else {
                setIsLoading(false);
                setIsAlertOpen(true);
                setAlertMessage('Favor de intentar nuevamente. Si el problema persiste, contacte a soporte.');
            }
        };

        fetchProducts();
    }, []); // Empty dependency array ensures this runs only once

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setProduct({
            ...product,
            [name]: value
        });
    };

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const selectedProductId = e.target.value;
        const selectedProduct = products.find((p) => p.product_id.toString() === selectedProductId);

        if (selectedProduct) {
            setProduct({
                name: selectedProduct.name || '',
                default_code: selectedProduct.default_code || '',
                list_price: selectedProduct.list_price || '',
                uom_id: selectedProduct.uom_id || '',
                categ_id: selectedProduct.categ_id || '',
                odoo_id: selectedProduct.odoo_product_id || '',
                barcode: selectedProduct.barcode || '',
                product_id: selectedProduct.product_id || '',
            });
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const name = product.name;
        const default_code = product.default_code;
        const list_price = product.list_price;
        const barcode = product.barcode;

        if (!name || !default_code || !list_price || !barcode) {
            setIsAlertOpen(true);
            setAlertMessage('Favor de llenar todos los campos');
            console.log(name, default_code, list_price, barcode);
            return;
        }

        const data = {
            name,
            default_code,
            list_price,
            barcode,
        };

        putProduct(Number(product.product_id), data)
            .then((response) => {
                if (response.success) {
                    setIsAlertOpen(true);
                    setAlertMessage('Producto actualizado correctamente');
                    const fetchProducts = async () => {
                        setIsLoading(true);

                        const productsFromDB = await getProductsDB();
                        if (Array.isArray(productsFromDB.data)) {
                            setProducts(productsFromDB.data);

                            setIsLoading(false);
                            setIsAlertOpen(true);
                            setAlertMessage("Productos sincronizados correctamente");
                        }

                        else {
                            setIsLoading(false);
                            setIsAlertOpen(true);
                            setAlertMessage('Favor de intentar nuevamente. Si el problema persiste, contacte a soporte.');
                        }
                    };

                    fetchProducts();
                } else {
                    setIsAlertOpen(true);
                    setAlertMessage('Favor de intentar nuevamente. Si el problema persiste, contacte a soporte.');
                }
            });

    };

    const handleGetProducts = async () => {
        setIsLoading(true);
        const token = getCookie('user') as string;
        const productsFromOdoo = await getProductsFromOdoo(token);

        if (productsFromOdoo.success) {
            const productsFromDB = await getProductsDB();
            if (Array.isArray(productsFromDB.data)) {
                setProducts(productsFromDB.data);
            }
            setIsLoading(false);
            setIsAlertOpen(true);
            setAlertMessage("Productos sincronizados correctamente");
        }
        else {
            setIsLoading(false);
            setIsAlertOpen(true);
            setAlertMessage('Favor de intentar nuevamente. Si el problema persiste, contacte a soporte.');
        }
    };

    return (
        <>
            <Navbar />
            <div className="container mx-auto p-4">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Editar Producto</h1>
                    <button
                        onClick={handleGetProducts}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-400 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        <ArrowDownIcon className="h-5 w-5 mr-2" />
                        Sincronizar
                    </button>
                </div>

                <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700">Seleccionar Producto</label>
                    <select
                        name="selected_product"
                        onChange={handleSelectChange}
                        className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                    >
                        <option value="">Seleccione un producto</option>
                        {products
                            .sort((a, b) => a.name.localeCompare(b.name))
                            .map((product) => (
                                <option key={product.product_id} value={product.product_id}>
                                    {`${product.name} - ${product.default_code || 'Sin código'}`}
                                </option>
                            ))}
                    </select>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Nombre</label>
                        <input
                            type="text"
                            name="name"
                            value={product.name}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Código Interno</label>
                        <input
                            type="text"
                            name="default_code"
                            value={product.default_code}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Barcode</label>
                        <input
                            type="number"
                            name="barcode"
                            value={product.barcode}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Precio</label>
                        <input
                            type="number"
                            name="list_price"
                            value={product.list_price}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">ID de Unidad de Medida</label>
                        <input
                            type="text"
                            name="uom_id"
                            value={product.uom_id}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            readOnly
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">ID de Producto en Odoo</label>
                        <input
                            type="number"
                            name="odoo_id"
                            value={product.odoo_id}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            readOnly
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">ID de Categoría</label>
                        <input
                            type="text"
                            name="categ_id"
                            value={product.categ_id}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                            readOnly
                        />
                    </div>

                    <div className="flex space-x-2">
                        <button
                            type="submit"
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            <PencilIcon className="h-5 w-5 mr-2" />
                            Guardar
                        </button>
                    </div>
                </form>
            </div>
            {isLoading && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
                    <div className="text-white">
                        <h2>Cargando...</h2>
                    </div>
                </div>
            )}
            <AlertModal
                isOpen={isAlertOpen}
                onClose={() => setIsAlertOpen(false)}
                message={alertMessage}
            />
        </>
    );
};

export default EditProductPage;
