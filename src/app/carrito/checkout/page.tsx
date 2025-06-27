"use client"

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import AlertModal from '@/app/components/alert/AlertModal';
import { getCookie } from "cookies-next";
import { verifyToken, getAllWarehouses, getAddress, setDeliveryType, getCart, postOdoo, createSaleOrderWeb, createAddress } from "@/app/api/requests";
import { TruckIcon, ShoppingBagIcon, ChatBubbleBottomCenterIcon, ChevronRightIcon, MapPinIcon } from "@heroicons/react/24/outline";


const Checkout = () => {
    const [selectedDelivery, setSelectedDelivery] = useState("");
    const [Block, setBlock] = useState("");
    const [usrName, setUsrName] = useState("");
    const token = getCookie("token");
    const [isFormValid, setIsFormValid] = useState(false);
    const [saveAddress, setSaveAddress] = useState(false);
    const [Finish, setFinish] = useState(false);
    const [missInfo, setMissInfo] = useState(false);
    const [closeMsg, setCloseMsg] = useState(false);
    const [odooFolio, setOdooFolio] = useState(false);
    const [userPhone, setUserPhone] = useState("");
    const [msgErr, setMsgErr] = useState(false);
    const [userAddress, setUserAddress] = useState({ name: "", state: "", city: "", zip_code: "", neighborhood: "", street: "", number_street: "" });
    const [addresName, setAddresName] = useState("");
    const [addres, setAddres] = useState<any[]>([]);
    const [warehouse_id, setWarehouseId] = useState("");
    const [warehouses, setWarehouses] = useState<any[]>([]);
    const [isEditingUserInfo, setIsEditingUserInfo] = useState(false);
    const [Phone, setPhone] = useState("");
    const [Address, setAddress] = useState({ name: "", state: "", city: "", zip_code: "", neighborhood: "", street: "", number_street: "" });
    // const [Subtotal, setSubtotal] = useState(0);
    const [Discount, setDiscount] = useState(0);
    const [Total, setTotal] = useState(0);
    const [DeliveryCost, setDeliveryCost] = useState(false);
    const [Email, setEmail] = useState('')

    const motionProps = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
        transition: { duration: 0.75, ease: "easeOut" },
    };

    const cardClass = "bg-white border border-gray-300 rounded-lg p-4 mt-4 max-w-xl mx-auto";

    useEffect(() => {
        const newAddrs = addres.find((w: any) => w.name == addresName)
        setAddress(prev => ({ ...prev, ...newAddrs }));
    }, [addresName])

    const handleToggleEditUser = () => {
        if (isEditingUserInfo) {
            setIsFormValid(!isEditingUserInfo);
            const token = localStorage.getItem('token')
            const pairs = [[userPhone, Phone], [JSON.stringify(userAddress), JSON.stringify(Address)]];
            const hasChanged = pairs.some(([current, newValue]) => current !== newValue);
            setUserPhone(Phone);
            setUserAddress({ ...Address });
            if (hasChanged && token) setSaveAddress(true);
        }
        setIsEditingUserInfo(!isEditingUserInfo);
        setIsFormValid(isEditingUserInfo);
    };

    const handleCreateAddress = async () => {
        const token = localStorage.getItem('token');
        if (!token) return;
        const isEmpty = !Address.name && !Address.state && !Address.zip_code && !Address.neighborhood && !Address.street && !Address.number_street && !Address.city;
        if (isEmpty) { setMissInfo(true); return; }
        const tokenVerification = await verifyToken(token);
        if (!tokenVerification.success) return;

        const userId = tokenVerification.data.user.res_partner_id;
        const addressList = await getAddress(token);

        const exist = addressList.data.find((w: any) =>
            w.name === Address.name ||
            w.street === Address.street ||
            w.number_street === Address.number_street ||
            w.neighborhood === Address.neighborhood ||
            w.zip_code === Address.zip_code ||
            w.city === Address.city ||
            w.state === Address.state
        );
        if (exist) { setMsgErr(true); return; }
        const addressData = {
            name: Address.name,
            street: Address.street,
            number_street: Address.number_street,
            neighborhood: Address.neighborhood,
            zip_code: Address.zip_code,
            city: Address.city,
            state: Address.state,
            res_partner_id: userId
        };
        const addressResponse = await createAddress(addressData);
        if (addressResponse.success) {
            setSaveAddress(false);
            setCloseMsg(true);
        }
        setIsEditingUserInfo(!isEditingUserInfo)
    };

    const handleToggleDeliveryType = (type: string) => {
        setIsFormValid(true);
        setIsEditingUserInfo(false);
        setSelectedDelivery(type);
        setBlock(type);
        if (!token) return;
        setDeliveryType(token, type);
    };

    useEffect(() => {
        const fetchWarehouses = async () => {
            subtotalUpdated();
            WhereHouseName();
            const response = await getAllWarehouses();
            setWarehouses(response.data);
            if (!token) return;
            try {
                const addressResp = await getAddress(token);
                setAddres(addressResp.data)
            } catch (error) {
                console.error(error);
            }
        };
        fetchWarehouses();
    }, []);

    const WhereHouseName = async () => {
        if (!token) return;

        try {
            const [warehouses, addressResp, tokenResp] = await Promise.all([getAllWarehouses(), getAddress(token), verifyToken(token)]);
            if (!tokenResp.success) return;
            const { name, city, neighborhood, number_street, state, street, zip_code } = addressResp.data[0];
            setAddress({ name, city, neighborhood, number_street, state, street, zip_code });
            setUserAddress({ name, city, neighborhood, number_street, state, street, zip_code });

            const warehouseId = localStorage.getItem("warehouse_id");
            const matchedWarehouse = warehouses.data.find((w: any) => w.odoo_id == warehouseId);
            setWarehouseId(matchedWarehouse?.name ?? "");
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
            // setSubtotal(subtotal)
            setTotal(total)
        }
        else {
            const listDic: any[] = JSON.parse(localStorage.getItem("listDic") || "[]");
            var discount: any = Array.isArray(listDic) ? listDic.reduce((acc: number, i: any) => acc + i.discount || 0, 0) : 0;
            var subtotal: any = Array.isArray(listDic) ? listDic.reduce((acc: number, i: any) => acc + (i.quantity || 0) * parseFloat(i.list_price || 0), 0) : 0;
            total = (subtotal || 0) - (discount || 0)
            setDiscount(discount)
            // setSubtotal(subtotal)
            setTotal(total)
        }
        if (total < 999)
            setDeliveryCost(false)
        else
            setDeliveryCost(true)
    }

    const verificar = async () => {
        const token = getCookie('token') || '';
        const isDelivery = selectedDelivery === 'delivery';
        const isAddressEmpty = Object.values(Address).every(v => v.trim() === '');
        const isInvalid = (isDelivery && isAddressEmpty) || (!isDelivery && !warehouse_id) || (!token && !Email);
        if (isInvalid) return setMissInfo(true);

        let [usr, response, warehouses] = await Promise.all([verifyToken(token), getCart(token), getAllWarehouses()]);
        if (usr?.statusCode === 401) usr = null;
        if (response.error) {
            const localData = JSON.parse(localStorage.getItem("listDic") || "[]");
            response.data = localData.map((item: any) => ({
                ...item,
                product_odoo_id: item.odoo_product_id,
                uom_id: 1,
                price_unit: item.list_price,
                name: item.title,
                product_uom_qty: item.quantity
            }));
        }

        const selectedWarehouse = warehouses?.data.find((w: any) => w.name === warehouse_id)?.odoo_id || 0;
        const today = new Date().toLocaleString('sv-SE').replace('T', ' ');

        var deliveryNote = '';
        if (!token) {
            deliveryNote = isDelivery
                ? `Entrega a domicilio. 
                A nombre de ${usrName} con correo ${Email}. Direccion:
                Calle: ${Address.street},
                NumeroExterno: ${Address.number_street},
                Colonia: ${Address.neighborhood},
                Ciudad: ${Address.city},
                C.P.: ${Address.zip_code},
                Estado: ${Address.state}`
                : `Recoger en puntos de recolección. A nombre de ${usrName} con correo ${Email}`;
        } else {
            deliveryNote = isDelivery
                ? `Entrega a domicilio. Direccion:
                Calle: ${Address.street},
                NumeroExterno: ${Address.number_street},
                Colonia: ${Address.neighborhood},
                Ciudad: ${Address.city},
                C.P.: ${Address.zip_code},
                Estado: ${Address.state}`
                : 'Recoger en puntos de recolección';
        }
        const orderData = {
            partner_id: usr?.data.user.odoo_partner_id || 'gest',
            order_line: response.data.map((item: any) => [0, 0, {
                product_id: item.product_odoo_id,
                product_uom_qty: item.product_uom_qty,
                price_unit: item.price_unit,
                name: item.name,
                product_uom: item.uom_id
            }]),
            warehouse_id: isDelivery ? 46 : selectedWarehouse,
            date_order: today,
            validity_date: today,
            note: `Tipo de entrega: ${deliveryNote}`
        };

        const post = await postOdoo(token, orderData);
        if (post.result.status !== 'success') return;
        const [createdOrder] = post.result.data;
        createdOrder['email'] = Email;
        setOdooFolio(createdOrder.folio_odoo);
        createSaleOrderWeb(token, createdOrder);
        setFinish(true);
        localStorage.setItem("listDic", '');
    };


    return (
        <>
            <div >
                <header className="bg-white py-4 px-6 flex justify-between items-center shadow-md">
                    <div className="flex items-center space-x-2">
                        <button onClick={() => { window.location.href = "/carrito"; }} className="p-2 rounded-full text-blue-600 hover:bg-blue-100 transition" >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <img src="/assets/logo-checkoutt.png" className="w-11" />
                    </div>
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
                            <motion.div {...motionProps} className={cardClass}>
                                <h1 className="text-xl font-bold mb-4">¿Cómo te gustaría recibir tu pedido?</h1>
                                {/* className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded" */}
                                <button className={`px-4 py-3 rounded-md w-full flex items-center justify-between border ${selectedDelivery === "delivery"
                                    ? "bg-blue-700 text-white" : "bg-white text-black"}`}
                                    onClick={() => { handleToggleDeliveryType("delivery"); }}>
                                    <TruckIcon className="w-5 h-5" />
                                    <span>Entrega a domicilio</span>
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
                                <motion.div {...motionProps} className={cardClass}>
                                    <div className="flex items-center justify-between mb-2">
                                        <h2 className="text-lg font-semibold">Datos de entrega</h2>
                                        <div className="flex gap-4">
                                            {isEditingUserInfo ? (
                                                <>
                                                    <button onClick={() => { setIsEditingUserInfo(false), setPhone(userPhone), setAddress({ ...userAddress }) }} className="text-red-600 hover:underline transition-colors" >
                                                        Cancelar
                                                    </button>
                                                    <button onClick={handleToggleEditUser} className="text-green-600 hover:underline transition-colors" >
                                                        Aceptar
                                                    </button>
                                                </>
                                            ) : (
                                                <>
                                                    {addres?.length > 0 && (
                                                        <select
                                                            className="w-full border border-gray-300 rounded-md py-1 pl-3 pr-8 text-sm"
                                                            value={addresName}
                                                            onChange={(e) => setAddresName(e.target.value)}>
                                                            {addres.map((a, index) => (
                                                                <option key={index} value={a.name}>
                                                                    {a.name}
                                                                </option>
                                                            ))}
                                                        </select>
                                                    )}
                                                    <button onClick={handleToggleEditUser} className="text-blue-600 hover:underline transition-colors" >
                                                        Editar
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                    {isEditingUserInfo ? (
                                        <div className="space-y-2">
                                            {!token ? (
                                                <div>
                                                    <label className="text-sm font-semibold text-gray-700 mb-1 block">Correo electrónico</label>
                                                    <input
                                                        type="email"
                                                        value={Email}
                                                        onChange={(e) => setEmail(e.target.value)}
                                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        placeholder="tuemail@ejemplo.com"
                                                    />
                                                    <label className="text-sm font-semibold text-gray-700 mb-1 block">Nombre</label>
                                                    <input
                                                        type="text"
                                                        value={usrName}
                                                        onChange={(e) => setUsrName(e.target.value)}
                                                        className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        placeholder="Nombre"
                                                    />
                                                </div>
                                            ) : (
                                                <div>
                                                    <label className="block text-sm font-medium">Nombre Direccion:</label>
                                                    <input type="text" value={Address.name} onChange={(e) => setAddress(prev => ({ ...prev, name: e.target.value }))} className="border border-gray-300 rounded px-3 py-1 w-full" />
                                                </div>
                                            )}
                                            <div>
                                                {/* | userAddress, setUserAddress | Address, setAddress | */}
                                                <label className="block text-sm font-medium">Dirección:</label>
                                                <div className="grid grid-cols-2 gap-4 mb-4">
                                                    <input type="text" placeholder="Calle*" className="border border-gray-300 rounded px-3 py-1 w-full"
                                                        value={Address.street}
                                                        onChange={(e) => setAddress(prev => ({ ...prev, street: e.target.value }))}
                                                    />
                                                    <input type="number" placeholder="Número*" className="border border-gray-300 rounded px-3 py-1 w-full"
                                                        value={Address.number_street}
                                                        onChange={(e) => setAddress((prev) => ({ ...prev, number_street: e.target.value }))}
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-4 mb-4">
                                                    <input type="text" placeholder="Colonia*" className="border border-gray-300 rounded px-3 py-1 w-full"
                                                        value={Address.neighborhood}
                                                        onChange={(e) => setAddress((prev) => ({ ...prev, neighborhood: e.target.value }))}
                                                    />
                                                    <input type="number" placeholder="Código Postal*" className="border border-gray-300 rounded px-3 py-1 w-full"
                                                        value={Address.zip_code}
                                                        onChange={(e) => setAddress((prev) => ({ ...prev, zip_code: e.target.value }))}
                                                    />
                                                </div>
                                                <div className="grid grid-cols-2 gap-4 mb-4">
                                                    <input type="text" placeholder="Ciudad*" className="border border-gray-300 rounded px-3 py-1 w-full"
                                                        value={Address.city}
                                                        onChange={(e) => setAddress((prev) => ({ ...prev, city: e.target.value }))}
                                                    />
                                                    <input type="text" placeholder="Estado*" className="border border-gray-300 rounded px-3 py-1 w-full"
                                                        value={Address.state}
                                                        onChange={(e) => setAddress((prev) => ({ ...prev, state: e.target.value }))}
                                                    />
                                                </div>
                                            </div>
                                            {token && (
                                                <div>
                                                    <label className="block text-sm font-medium">Numero de telefono:</label>
                                                    <input type="number" value={Phone} onChange={(e) => setPhone(e.target.value)} className="border border-gray-300 rounded px-3 py-1 w-full" />
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div>
                                            {!token ? (<p>Correo: {Email}</p>) : (<p>Nombre: {Address.name}</p>)}
                                            {!token && (<p>A nombre de: {usrName}</p>)}
                                            <p>Dirección: {[Address.street, Address.number_street, Address.neighborhood, Address.city, Address.zip_code, Address.state].filter(Boolean).join(', ')}</p>
                                            {token && (<p>Numero de telefono: {userPhone}</p>)}
                                        </div>
                                    )}
                                </motion.div>)}
                            {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                            {Block === "pickup" && (
                                <motion.div {...motionProps} className="bg-white border border-gray-300 rounded-lg p-4 mt-4 w-full max-w-2xl mx-auto">
                                    <div className="p-6 flex flex-col gap-4">
                                        <div className="w-full">
                                            <h2 className="text-xl font-bold text-gray-800 mb-1">Sucursal</h2>
                                            <select
                                                className="w-full border border-gray-300 rounded-lg py-2 pl-3 pr-8 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                value={warehouse_id}
                                                onChange={(e) => setWarehouseId(e.target.value)}
                                            >
                                                <option value="" disabled hidden>Selecciona una sucursal</option>
                                                {warehouses.map((w, index) => (
                                                    <option key={index} value={w.name}>
                                                        {w.name}
                                                    </option>
                                                ))}
                                            </select>
                                            {!token && (
                                                <div className="mt-4 flex flex-col sm:flex-row gap-4">
                                                    <div className="w-full">
                                                        <h2 className="text-sm font-semibold text-gray-700 mb-1">Nombre</h2>
                                                        <input
                                                            type="text"
                                                            value={usrName}
                                                            onChange={(e) => setUsrName(e.target.value)}
                                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            placeholder="Nombre"
                                                        />
                                                    </div>
                                                    <div className="w-full">
                                                        <h2 className="text-sm font-semibold text-gray-700 mb-1">Correo electrónico</h2>
                                                        <input
                                                            type="email"
                                                            value={Email}
                                                            onChange={(e) => setEmail(e.target.value)}
                                                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                            placeholder="tuemail@ejemplo.com"
                                                        />
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <div className="w-full">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28800.02586901494!2d-103.44885349273683!3d25.538269203111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x868fdb9ff3fea0a7%3A0x33fa08ff004fe952!2sPinturas%20Acuario!5e0!3m2!1sen!2smx!4v1727979933259!5m2!1sen!2smx"
                                            className="w-full h-[350px] border-0"
                                            allowFullScreen
                                            loading="lazy"
                                            referrerPolicy="no-referrer-when-downgrade"
                                        />
                                    </div>
                                </motion.div>
                            )}
                        </div>
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        <div className="lg-custom:w-1/3">
                            <div className="bg-white p-6 rounded-lg shadow-sm border">
                                <h2 className="text-2xl font-bold mb-6">Resumen</h2>
                                <div className="space-y-4 mb-6">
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
                                        <span>-${Discount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                    </div>
                                    <div>
                                        <div className="flex justify-between font-bold text-lg pt-4 border-t">
                                            <span>Total</span>
                                            {/* <span>${((Total - Discount) * 1.16).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> */}
                                            <span>${(Total - Discount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                                        </div>
                                        <span className="block w-full text-right text-sm font-normal text-gray-500"> *Este total incluye IVA (16%) </span>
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
                    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
                        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm text-center">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">¡Gracias por tu compra!</h2>
                            <p className="text-gray-600 mb-6">
                                Tu folio es: <span className="font-mono font-semibold text-gray-800">{odooFolio}</span>
                            </p>
                            <button onClick={() => { window.location.href = "/" }}
                                className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition transform text-white font-semibold py-2 px-6 rounded-full shadow-md" >
                                Volver al inicio
                            </button>
                        </div>
                    </div>
                )}
                {saveAddress && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                            <h2 className="text-xl font-bold mb-4">Confirmacion</h2>
                            <div className="mb-4">
                                <p>Desea guardar la direccion?</p>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button type="submit" onClick={() => { handleCreateAddress(), setIsEditingUserInfo(!isEditingUserInfo) }} className="flex items-center px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600" >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                    </svg>
                                    Guardar
                                </button>
                                <button type="button" onClick={() => { setSaveAddress(false), setIsEditingUserInfo(!isEditingUserInfo) }} className="flex items-center px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600" >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                                    </svg>
                                    No guardar
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <AlertModal
                isOpen={missInfo}
                onClose={() => { setMissInfo(false) }}
                message={'Falta información'}
            />
            <AlertModal
                isOpen={closeMsg}
                onClose={() => { setSaveAddress(false), setCloseMsg(false) }}
                message={'Guardado exitoso'}
            />
            <AlertModal
                isOpen={msgErr}
                onClose={() => { setMsgErr(false) }}
                message={'Esta direccion ya existe'}
            />
        </>
    );
};

export default Checkout;