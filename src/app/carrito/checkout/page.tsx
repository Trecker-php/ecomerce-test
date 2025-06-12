"use client"

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getCookie } from "cookies-next";
import { verifyToken, getAllWarehouses, getAddress, setDeliveryType, getCart, postOdoo, checkExistencesByWarehouse } from "@/app/api/requests";
import { TruckIcon, ShoppingBagIcon, ChatBubbleBottomCenterIcon, ChevronRightIcon, MapIcon, MapPinIcon } from "@heroicons/react/24/outline";


const Checkout = () => {
    // const [SpecialClient, setSpecialClient] = useState(false);
    const [selectedDelivery, setSelectedDelivery] = useState("");
    const [Block, setBlock] = useState("");
    const [isFormValid, setIsFormValid] = useState(false);
    const [visible4, setVisible4] = useState(false);
    const [visible6, setVisible6] = useState(false);
    const [Finish, setFinish] = useState(false);
    const [Endbtm, setEndbtm] = useState(false);
    const [odooFolio, setOdooFolio] = useState(false);
    const [userName, setUserName] = useState("");
    const [userMail, setUserMail] = useState("");
    const [userPhone, setUserPhone] = useState("");
    const [userAddress, setUserAddress] = useState("");

    const [isEditingWharehouse, setIsEditingWharehouse] = useState(false);
    const [warehouse_id, setWarehouseId] = useState("");
    const [warehouses, setWarehouses] = useState<any[]>([]);
    const [isEditingUserInfo, setIsEditingUserInfo] = useState(false);
    const [Name, setName] = useState("");
    const [Mail, setMail] = useState("");
    const [Phone, setPhone] = useState("");
    const [Address, setAddress] = useState("");
    const [Subtotal, setSubtotal] = useState(0);
    const [Discount, setDiscount] = useState(0);
    const [Total, setTotal] = useState(0);
    const [DeliveryCost, setDeliveryCost] = useState(false);

    const handleToggleEditUser = () => {
        if (isEditingUserInfo) {
            setUserName(Name);
            setUserMail(Mail);
            setUserPhone(Phone);
            setUserAddress(Address);
        } else {
            setName(userName);
            setMail(userMail);
            setPhone(userPhone);
            setAddress(userAddress);
        }
        setIsEditingUserInfo(!isEditingUserInfo);
    };

    const handleToggleEditWharehose = () => {
        if (isEditingWharehouse) { };
        setIsEditingWharehouse(!isEditingWharehouse);
    };

    const handleToggleDeliveryType = (type: string) => {
        setEndbtm(true);
        setIsFormValid(true);
        setIsEditingUserInfo(false);
        setIsEditingWharehouse(false);
        setSelectedDelivery(type);
        setBlock(type);
        const token = getCookie("token");
        if (!token) return;
        setDeliveryType(token, type);
    };

    useEffect(() => {
        subtotalUpdated();
        WhereHouseName();
        const fetchWarehouses = async () => {
            try {
                const response = await getAllWarehouses();
                setWarehouses(response.data);
            } catch (error) {
                console.error(error);
            }
        };
        fetchWarehouses();
    }, []);

    const WhereHouseName = async () => {
        const token = getCookie("token");
        if (!token) return;

        try {
            const [warehouses, addressResp, tokenResp] = await Promise.all([getAllWarehouses(), getAddress(token), verifyToken(token)]);

            if (!tokenResp.success) return;
            const { state, city, zip_code, neighborhood, street, number_street } = addressResp.data[0];
            setUserAddress(`${state}, ${city}, ${zip_code}, ${neighborhood}, ${street}, ${number_street}`);

            const warehouseId = localStorage.getItem("warehouse_id");
            const matchedWarehouse = warehouses.data.find((w: any) => w.odoo_id == warehouseId);
            setWarehouseId(matchedWarehouse)

            setWarehouseId(matchedWarehouse?.name ?? "");
            setUserName(tokenResp.data.user.username);
            setUserPhone(tokenResp.data.user.mobile);
            setUserMail(tokenResp.data.user.email);

        } catch (error) {
            console.error("Error en WhereHouseName:", error);
        }
    };

    const subtotalUpdated = async () => {
        var total = 0
        const token = getCookie('token');
        if (typeof token === 'string') {
            const response = await getCart(token);
            var discount = Array.isArray(response.data) ? response.data.reduce((acc: number, i: any) => acc + i.discount || 0, 0) : 0;
            var subtotal = Array.isArray(response.data) ? response.data.reduce((acc: number, i: any) => acc + (i.product_uom_qty || 0) * parseFloat(i.price_unit || 0), 0) : 0;
            total = (subtotal || 0) - (discount || 0)
            setDiscount(discount)
            setSubtotal(subtotal)
            setTotal(total)
        };
        if (total < 999)
            setDeliveryCost(false)
        else
            setDeliveryCost(true)
    }

    const verificar = async () => {
        const token = getCookie('token');
        if (!token) return;
        const usr = await verifyToken(token);
        const response = await getCart(token);
        const warehouses = await getAllWarehouses();
        const matchedWarehouse = warehouses.data.find((w: any) => w.odoo_id == localStorage.getItem("warehouse_id"));
        const today = new Date().toLocaleString('sv-SE').replace('T', ' ');
        const data = {
            partner_id: usr.data.user.odoo_partner_id,
            order_line: response.data.map((item: any) => {item.product_odoo_id, item.quantity, item.price_unit, item.product_uom_id, item.name}),
            warehouse_id: (matchedWarehouse?.odoo_id ?? ""),
            date_order: (today),
            validity_date: (today)
        }
        // EN DESARROLLO
        const xxx = await postOdoo(token, data);
        if (!xxx.success) return;
        setOdooFolio(xxx.data.folio_odoo)
        // setFinish(true)
        console.log('setOdooFolio: ', odooFolio)
    }

    return (
        <div >
            <header className="bg-white py-4 px-6 flex justify-between items-center shadow-md">
                <img src="/assets/logo-checkoutt.png" alt="Nike" className="w-11" />
                <p className="text-sm font-medium">871-000-0000</p>
                <div className="flex items-center space-x-4">
                    <ChatBubbleBottomCenterIcon className="w-6 h-6" />
                    <ShoppingBagIcon className="w-6 h-6" />
                </div>
            </header>

            <div className="container mx-auto py-8 min-h-screen">
                <div className="flex flex-col lg-custom:flex-row gap-8">
                    <div className="lg-custom:w-2/3">
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        {/* {Delivery && ( */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.75, ease: "easeOut" }}
                            className="bg-white border border-gray-300 rounded-lg p-4 mt-4 max-w-xl mx-auto"
                        >
                            <h1 className="text-xl font-bold mb-4">¿Cómo te gustaría recibir tu pedido?</h1>
                            {/* className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded" */}
                            <button className={`px-4 py-3 rounded-md w-full flex items-center justify-between border ${selectedDelivery === "delivery"
                                ? "bg-blue-700 text-white" : "bg-white text-black"}`}
                                onClick={() => { handleToggleDeliveryType("delivery"); }}>
                                <TruckIcon className="w-5 h-5" />
                                <span>Entrega en domicilio</span>
                                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                            </button>
                            <br />
                            <button className={`px-4 py-3 rounded-md w-full flex items-center justify-between border ${selectedDelivery === "pickup"
                                ? "bg-blue-700 text-white" : "bg-white text-black"}`}
                                onClick={() => { handleToggleDeliveryType("pickup"); }}>
                                <MapPinIcon className="w-5 h-5" />
                                <span>Recoger en puntos de recolección</span>
                                <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                            </button>
                        </motion.div>{/* )} */}
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        {Block === "delivery" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.75, ease: "easeOut" }}
                                className="bg-white border border-gray-300 rounded-lg p-4 mt-4 w-96 mx-auto"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-lg font-semibold">Datos de entrega</h2>
                                    <button
                                        onClick={handleToggleEditUser}
                                        className="text-blue-600 hover:underline"
                                    >
                                        {isEditingUserInfo ? "Aceptar" : "Editar"}
                                    </button>
                                </div>
                                {isEditingUserInfo ? (
                                    <div className="space-y-2">
                                        <div>
                                            <label className="block text-sm font-medium">Nombre:</label>
                                            <input
                                                type="text"
                                                value={Name}
                                                onChange={(e) => setName(e.target.value)}
                                                className="border border-gray-300 rounded px-3 py-1 w-full"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium">Direccion:</label>
                                            <input
                                                type="text"
                                                value={Address}
                                                onChange={(e) => setAddress(e.target.value)}
                                                className="border border-gray-300 rounded px-3 py-1 w-full"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium">Correo:</label>
                                            <input
                                                type="text"
                                                value={Mail}
                                                onChange={(e) => setMail(e.target.value)}
                                                className="border border-gray-300 rounded px-3 py-1 w-full"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium">Numero:</label>
                                            <input
                                                type="number"
                                                value={Phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                className="border border-gray-300 rounded px-3 py-1 w-full"
                                            />
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <p>Nombre: {userName}</p>
                                        <p>Direccion: {userAddress}</p>
                                        <p>Correo: {userMail}</p>
                                        <p>Numero: {userPhone}</p>
                                    </div>
                                )}
                            </motion.div>)}
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        {Block === "pickup" && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.75, ease: "easeOut" }}
                                className="bg-white border border-gray-300 rounded-lg p-4 mt-4 w-96 mx-auto"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <h2 className="text-lg font-semibold">Sucursal</h2>
                                    <button
                                        onClick={handleToggleEditWharehose}
                                        className="text-blue-600 hover:underline"
                                    >
                                        {isEditingWharehouse ? "Aceptar" : "Editar"}
                                    </button>
                                </div>
                                {isEditingWharehouse ? (
                                    <div className="space-y-2">
                                        <div>
                                            <label className="block text-sm font-medium">Sucursal:</label>
                                            <select
                                                className="w-full border border-gray-300 rounded-md py-1 pl-3 pr-8 text-sm"
                                                value={warehouse_id}
                                                onChange={(e) => setWarehouseId(e.target.value)}>
                                                {warehouses.map((warehouse, index) => (
                                                    <option key={index} value={warehouse.name}>
                                                        {warehouse.name}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                ) : (
                                    <div>
                                        <p>Sucursal: {warehouse_id}</p>
                                    </div>
                                )}
                            </motion.div>)}
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        {/* {SpecialClient && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.75, ease: "easeOut" }}
                                className="bg-white border border-gray-300 rounded-lg p-4 mt-4 max-w-xl mx-auto"
                            >
                                <h1 className="text-xl font-semibold mb-4">Pago</h1>
                                <h2 className="text-lg font-medium mb-2">¿Tienes una orden de compra?</h2>
                                <input
                                    type="text"
                                    placeholder="Orden de compra"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                                <h2 className="text-lg font-medium mb-2">¿Tienes un código promocional?</h2>
                                <input
                                    type="text"
                                    placeholder="Promoción"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                            </motion.div>)} */}
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        {visible4 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.75, ease: "easeOut" }}
                                className="bg-white border border-gray-300 rounded-lg p-4 mt-4 max-w-xl mx-auto"
                            >
                                <div>
                                    <h1 className="text-xl font-semibold mb-4">Datos de envío</h1>
                                    <p>Envío gratuito</p>
                                    <p>Llega: Fecha</p>
                                </div>
                            </motion.div>)}
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        {visible6 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.75, ease: "easeOut" }}
                                className="bg-white border border-gray-300 rounded-lg p-4 mt-4 max-w-xl mx-auto"
                            >
                                <h2 className="text-lg font-medium mb-4">Forma de pago</h2>
                                <button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded mb-4">
                                    Tarjeta de crédito
                                </button>

                                <h3 className="text-lg font-medium mb-2">Ingresa tus datos de pago:</h3>
                                <input
                                    type="text"
                                    placeholder="Nombre"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                                <input
                                    type="text"
                                    placeholder="Número de tarjeta"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                                <input
                                    type="text"
                                    placeholder="MM/AA"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                                <input
                                    type="text"
                                    placeholder="CVC"
                                    className="w-full p-2 border border-gray-300 rounded mb-4 focus:outline-none focus:border-gray-500"
                                />
                            </motion.div>)}
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        {visible6 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.75, ease: "easeOut" }}
                                className="bg-white border border-gray-300 rounded-lg p-4 mt-4 max-w-xl mx-auto"
                            >
                                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded">
                                    Realizar pedido
                                </button>

                                <h1 className="text-xl font-bold mb-4">Resumen del pedido</h1>
                                <div className="flex justify-between items-center mb-2">
                                    <span>Subtotal</span>
                                    <span>$4,558.00</span>
                                </div>
                                <div className="flex justify-between items-center mb-2">
                                    <span>Entrega/Envío</span>
                                    <span>Gratis</span>
                                </div>
                                <hr />
                                <div className="flex justify-between items-center font-bold text-lg">
                                    <span>Total</span>
                                    <span>$4,558.00</span>
                                </div>
                                <div className="mt-4">
                                    <hr />
                                    <p>Llega el mar 19 de nov</p>
                                    <div className="flex items-center space-x-2 mt-2">
                                        <img src="/assets/product.png" alt="Product" className="w-16 h-16" />
                                        <div>
                                            <p className="font-medium">Pintura</p>
                                            <p className="text-gray-500 text-sm">Cant. 1, $2,559</p>
                                        </div>
                                    </div>
                                </div>
                                <button className="bg-black text-white px-6 py-3 rounded-md mt-4 w-full">
                                    Editar
                                </button>
                            </motion.div>)}
                        {/* </div> */}
                    </div>
                    {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                    <div className="lg-custom:w-1/3">
                        <div className="bg-white p-6 rounded-lg shadow-sm border">
                            <h2 className="text-2xl font-bold mb-6">Resumen</h2>
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between">
                                    <span>Subtotal</span>
                                    <span>${Subtotal.toLocaleString("en-US")}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span title="Pedidos mayores a $999.00 califican para envio gratis">
                                        Gastos de envío
                                        <br />
                                        y gestión estimados
                                    </span>
                                    {DeliveryCost ? (
                                        <span className="font-bold text-green-600">¡Gratis!</span>
                                    ) : (
                                        <span className="font-bold">$99.00</span>
                                    )}
                                </div>
                                <div className="flex justify-between text-green-600">
                                    <span>Descuento total</span>
                                    <span>-${Discount.toLocaleString("en-US")}</span>
                                </div>
                                <div className="flex justify-between font-bold text-lg pt-4 border-t">
                                    <span>Total</span>
                                    <span>${Total.toLocaleString("en-US")}</span>
                                </div>
                            </div>
                            <button disabled={!isFormValid} onClick={verificar}
                                className={`bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded mx-auto block transition-colors duration-300 ${!isFormValid ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                Realizar pedido
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {Finish && (
                <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
                    <div className="text-white">
                        <h2>Cargando...</h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Checkout;