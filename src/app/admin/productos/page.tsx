'use client'

import React, { useEffect, useState } from 'react';
import { PencilIcon, TrashIcon } from '@heroicons/react/24/solid';
import Navbar from '../components/navbar';
import { ArrowDownIcon, ArrowUpIcon } from '@heroicons/react/24/outline';

const EditProductPage = () => {
    const [products, setProducts] = useState<any[]>([]); // Idealmente deberías crear una interfaz para el tipo de producto


    const [product, setProduct] = useState({
        short_description: '',
        description: '',
        odoo_product_id: '',
        status_product_promotions: false,
        product_performance: '',
        product_durability: '',
        category_id: '',
        is_active: false,
        price: '',
        internal_code: '',
        images: '',
        unit_measurement: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target as HTMLInputElement | HTMLTextAreaElement;
        const checked = (e.target as HTMLInputElement).checked;
        setProduct({
            ...product,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setProduct({
            ...product,
            [name]: value
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
    };

    const handleGetProducts = () => {
        fetch('http://localhost:3030/external-api/products', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.status === "success") {
                    setProducts(data.data);
                }
            })
            .catch((error) => {
                console.error(error);
            });
    };

    useEffect(() => {
        fetch('http://localhost:3030/external-api/products', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        })
            .then((response) => response.json()) // Convierte la respuesta a JSON
            .then((data) => {
                if (data.status === "success") {
                    setProducts(data.data); // Guarda los productos en el estado
                }
            })
            .catch((error) => {
                console.error(error);
            });
    }, []);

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
                        {products.map((product) => (
                            <option key={product.id} value={product.id}>
                                {`${product.name} - ${product.default_code || 'Sin código'} - $${product.list_price}`}
                            </option>
                        ))}
                    </select>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Descripción Corta</label>
                        <input
                            type="text"
                            name="short_description"
                            value={product.short_description}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Descripción</label>
                        <textarea
                            name="description"
                            value={product.description}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">ID de Producto en Odoo</label>
                        <input
                            type="number"
                            name="odoo_product_id"
                            value={product.odoo_product_id}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            name="status_product_promotions"
                            checked={product.status_product_promotions}
                            onChange={handleChange}
                            className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm font-medium text-gray-700">Promociones de Producto</label>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Rendimiento del Producto</label>
                        <input
                            type="text"
                            name="product_performance"
                            value={product.product_performance}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Durabilidad del Producto</label>
                        <input
                            type="text"
                            name="product_durability"
                            value={product.product_durability}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">ID de Categoría</label>
                        <input
                            type="number"
                            name="category_id"
                            value={product.category_id}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            name="is_active"
                            checked={product.is_active}
                            onChange={handleChange}
                            className="h-4 w-4 text-indigo-600 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm font-medium text-gray-700">Está Activo</label>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Precio</label>
                        <input
                            type="number"
                            step="0.0001"
                            name="price"
                            value={product.price}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Código Interno</label>
                        <input
                            type="text"
                            name="internal_code"
                            value={product.internal_code}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Imágenes</label>
                        <textarea
                            name="images"
                            value={product.images}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Unidad de Medida</label>
                        <input
                            type="text"
                            name="unit_measurement"
                            value={product.unit_measurement}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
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
            </div >
        </>
    );
};

export default EditProductPage;