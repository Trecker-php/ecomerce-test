"use client"

import Navbar from '../../components/navbar/Navbar'
import React, { useState, useEffect } from "react"
import { motion } from "framer-motion"
import AlertModal from '@/app/components/alert/AlertModal'
import { getCookie } from "cookies-next"
import { verifyToken, getAllWarehouses, getAddress, setDeliveryType, getCart, postOdoo, createSaleOrderWeb, createAddress } from "@/app/api/requests"
import { TruckIcon, ShoppingBagIcon, ChatBubbleBottomCenterIcon, ChevronRightIcon, MapPinIcon } from "@heroicons/react/24/outline"
import Link from 'next/link'
import Direcciones from "./../../cuenta/perfil/Direcciones";


type AddressType = { name: string; state: string; city: string; zip_code: string; neighborhood: string; street: string; number_street: string }
const initialAddress: AddressType = { name: "", state: "", city: "", zip_code: "", neighborhood: "", street: "", number_street: "" }

const Checkout = () => {
    const [[A, setA], [B, setB], [C, setC], [D, setD], [E, setE], [F, setF], [G, setG], [H, setH], [I, setI]] =
        [useState(true), useState(false), useState(false), useState(false), useState(false), useState(false), useState(false), useState(true), useState(false)];
    const [DeliveryCost, setDeliveryCost] = useState(false)
    const [isFormValid, setIsFormValid] = useState(false)
    const [odooFolio, setOdooFolio] = useState(false)
    const [missInfo, setMissInfo] = useState(false)
    const [closeMsg, setCloseMsg] = useState(false)
    const [msgErr, setMsgErr] = useState(false)
    const [selectedDelivery, setSelectedDelivery] = useState("")
    const [warehouse_id, setWarehouseId] = useState("")
    const [addresName, setAddresName] = useState("")
    const [userPhone, setUserPhone] = useState("")
    const [usrName, setUsrName] = useState("")
    const [Block, setBlock] = useState("")
    const [Phone, setPhone] = useState("")
    const [Email, setEmail] = useState("")
    const [userAddress, setUserAddress] = useState<AddressType>(initialAddress)
    const [Address, setAddress] = useState<AddressType>(initialAddress)
    const [peyInf, setPeyInf] = useState({ name: "", num: "", date: "", ccv: "" })
    const [warehouses, setWarehouses] = useState<any[]>([])
    const [addres, setAddres] = useState<any[]>([])
    const [Discount, setDiscount] = useState(0)
    const [Total, setTotal] = useState(0)
    const token = getCookie("token")

    const toggle = () => setI(!I)
    const toggleInv = () => setC(!C)
    let isAddressIncomplete = false

    if (!Address) {
        isAddressIncomplete = true

    }
    else {
        isAddressIncomplete = !Address.state || !Address.city || !Address.zip_code || !Address.neighborhood || !Address.street || !Address.number_street

    }
    const isUserInfoEmpty = !usrName || !Email
    const isDisabled = !selectedDelivery || (selectedDelivery === "H" && (F || isAddressIncomplete || (!token && isUserInfoEmpty))) || (selectedDelivery === "pickup" && (!warehouse_id || (!token && isUserInfoEmpty)))

    const motionProps = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -20 }, transition: { duration: 0.75, ease: "easeOut" } }
    const cardClass = "rounded-lg p-4 mt-4 max-w-xl mx-auto"

    useEffect(() => {
        setAddress(a => ({ ...a, ...addres.find(w => w.name === addresName) }))
    }, [addresName])

    useEffect(() => {
        (async () => {
            await subtotalUpdated()
            await WhereHouseName()
            const { data } = await getAllWarehouses()
            setWarehouses(data)
            if (token) {
                const { data } = await getAddress(token)
                setAddres(data)
            }
        })()
    }, [])

    const handleToggleEditUser = () => {
        if (F) {
            const token = localStorage.getItem('token')
            const hasChanged = [userPhone !== Phone, JSON.stringify(userAddress) !== JSON.stringify(Address)].some(Boolean)
            setUserPhone(Phone)
            setUserAddress({ ...Address })
            if (hasChanged && token) setD(true)
        }
        setF(!F)
        setIsFormValid(!F)
    }


    const handleCreateAddress = async () => {
        const token = localStorage.getItem('token')
        if (!token) return
        if (Object.values(Address).every(v => !v)) return setMissInfo(true)
        const verify = await verifyToken(token)
        if (!verify.success) return

        const userId = verify.data.user.res_partner_id
        const { data } = await getAddress(token)
        if (data.find((w: any) => Object.keys(Address).some(k => (w as any)[k] === (Address as any)[k]))) return setMsgErr(true)

        const res = await createAddress({ ...Address, res_partner_id: userId })
        if (res.success) { setD(false); setCloseMsg(true) }
        setF(false)
    }

    const handleToggleDeliveryType = (t: any) => {
        setIsFormValid(true)
        setF(false)
        setSelectedDelivery(t)
        setBlock(t)
        if (token) setDeliveryType(token, t)
    }

    const WhereHouseName = async () => {
        if (!token) return
        try {
            const [w, a, t] = await Promise.all([getAllWarehouses(), getAddress(token), verifyToken(token)])
            if (!t.success) return
            setAddress(a.data[0])
            setUserAddress(a.data[0])
            const id = localStorage.getItem("warehouse_id")
            setWarehouseId(w.data.find((x: any) => x.odoo_id == id)?.name ?? "")
        } catch { }
    }

    const subtotalUpdated = async () => {
        let total = 0, discount = 0, subtotal = 0
        if (typeof token === 'string') {
            const { data } = await getCart(token)
            discount = data.reduce((a: any, i: any) => a + (i.discount || 0), 0)
            subtotal = data.reduce((a: any, i: any) => a + (i.product_uom_qty || 0) * parseFloat(i.price_unit || 0), 0)
        } else {
            const list = JSON.parse(localStorage.getItem("listDic") || "[]")
            discount = list.reduce((a: any, i: any) => a + (i.discount || 0), 0)
            subtotal = list.reduce((a: any, i: any) => a + (i.quantity || 0) * parseFloat(i.list_price || 0), 0)
        }
        total = subtotal - discount
        setDiscount(discount)
        setTotal(total)
        setDeliveryCost(total >= 999)
    }

    const verificar = async () => {
        if (Object.values(peyInf).some(v => !v)) return setMissInfo(true)
        const isDelivery = selectedDelivery === 'H'
        const emptyAddress = Object.values(Address).every(v => !v.trim())
        if ((isDelivery && emptyAddress) || (!isDelivery && !warehouse_id) || (!token && !Email)) return setMissInfo(true)

        let [usr, cart, w] = await Promise.all([verifyToken(token || ''), getCart(token || ''), getAllWarehouses()])
        if (usr?.statusCode === 401) usr = null
        if (cart.error) cart.data = JSON.parse(localStorage.getItem("listDic") || "[]").map((i: any) => ({ ...i, product_odoo_id: i.odoo_product_id, uom_id: 1, price_unit: i.list_price, name: i.title, product_uom_qty: i.quantity }))
        const warehouse = w?.data.find((x: any) => x.name === warehouse_id)?.odoo_id || 0
        const today = new Date().toISOString().split('T').join(' ').slice(0, 19)
        const note = isDelivery ? `Entrega a domicilio: ${JSON.stringify(Address)}` : `Recoger: ${usrName} ${Email}`

        const order = {
            partner_id: usr?.data.user.odoo_partner_id || 'guest',
            order_line: cart.data.map((i: any) => [0, 0, { product_id: i.product_odoo_id, product_uom_qty: i.product_uom_qty, price_unit: i.price_unit, name: i.name, product_uom: i.uom_id }]),
            warehouse_id: isDelivery ? 46 : warehouse,
            date_order: today, validity_date: today,
            note: `Tipo de entrega: ${note}`
        }

        const post = await postOdoo(token || '', order)
        if (post.result.status !== 'success') return
        const created = post.result.data[0]
        created.email = Email
        createSaleOrderWeb(token || '', created)
        setOdooFolio(created.folio_odoo)
        setE(true)
        localStorage.setItem("listDic", '')
    }
    return (
        <>
            <div className="bg-white">
                {I ? (
                    <header className="bg-white py-4 px-6 flex justify-between items-center shadow-md">
                        <div className="flex items-center space-x-2">
                            <button onClick={() => { window.location.href = "/carrito"; }} className="p-2 rounded-full text-blue-600 hover:bg-blue-100 transition" >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                </svg>
                            </button>
                            <img src="/assets/favicon.png" className="w-14" />
                        </div>
                        <p className="text-sm font-medium">871-000-0000</p>
                        <div className="flex items-center space-x-4">
                            <ChatBubbleBottomCenterIcon className="w-6 h-6" />
                            <ShoppingBagIcon className="w-6 h-6" />
                        </div>
                    </header>
                ) : (<Navbar />)}

                <div className="container mx-auto py-8 min-h-screen">
                    <div className="flex flex-col lg-custom:flex-row gap-8">
                        <div className="lg-custom:w-2/3">
                            {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                            {H && (
                                <>
                                    <motion.div {...motionProps} className={cardClass}>
                                        <h1 className="text-2xl font-bold mb-4 -mt-2">¿Cómo te gustaría recibir tu pedido?</h1>
                                        <button className={`shadow-lg px-4 py-3 rounded-md w-full flex items-center justify-between border ${selectedDelivery === "H"
                                            ? "bg-blue-700 text-white" : "bg-white text-black"}`}
                                            onClick={() => { handleToggleDeliveryType("H"); }}>
                                            <TruckIcon className="w-5 h-5" />
                                            <span>Entrega a domicilio</span>
                                            <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                                        </button>
                                        <br />
                                        <button className={`shadow-lg px-4 py-3 rounded-md w-full flex items-center justify-between border ${selectedDelivery === "pickup"
                                            ? "bg-blue-700 text-white" : "bg-white text-black"}`}
                                            onClick={() => { handleToggleDeliveryType("pickup"); }}>
                                            <MapPinIcon className="w-5 h-5" />
                                            <span>Recoger en puntos de recolección</span>
                                            <ChevronRightIcon className="w-5 h-5 text-gray-400" />
                                        </button>
                                    </motion.div>
                                    {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                                    {Block === "H" && !G && (
                                        <motion.div {...motionProps} className={cardClass}>
                                            <div className="flex items-center justify-between mb-2">
                                                <h2 className="text-lg font-semibold">Datos de entrega</h2>
                                                <div className="flex gap-4">
                                                    {F ? (<>
                                                        <button onClick={() => { setF(false), setPhone(userPhone), setAddress({ ...userAddress }) }} className="text-red-600 hover:underline transition-colors" >
                                                            Cancelar
                                                        </button>
                                                        <button onClick={handleToggleEditUser} className="text-green-600 hover:underline transition-colors" >
                                                            Aceptar
                                                        </button>
                                                    </>) : (<>
                                                        {isAddressIncomplete ? (
                                                            <>
                                                                <Link href="/cuenta/perfil">
                                                                    <button className="text-blue-600 hover:underline transition-colors" > Agregar </button>
                                                                </Link>
                                                            </>

                                                        ) : (
                                                            <>
                                                                {addres?.length > 0 && (
                                                                    <select value={addresName} onChange={(e) => setAddresName(e.target.value)}
                                                                        className="w-full border border-gray-300 rounded-md py-1 pl-3 pr-8 text-sm" >
                                                                        {addres.map((a, index) => (<option key={index} value={a.name}> {a.name} </option>))}
                                                                    </select>
                                                                )}
                                                                <button onClick={handleToggleEditUser} className="text-blue-600 hover:underline transition-colors" > Editar </button>
                                                            </>
                                                        )}

                                                    </>)}
                                                </div>
                                            </div>
                                            {F ? (
                                                <div className="space-y-2">
                                                    {!token ? (
                                                        <div>
                                                            <label className="text-sm font-semibold text-gray-700 mb-1 block">Correo electrónico</label>
                                                            <input type="email" value={Email} onChange={(e) => setEmail(e.target.value)} placeholder="tuemail@ejemplo.com"
                                                                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                                            <label className="text-sm font-semibold text-gray-700 mb-1 block">Nombre</label>
                                                            <input type="text" value={usrName} onChange={(e) => setUsrName(e.target.value)} placeholder="Nombre*"
                                                                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                                        </div>
                                                    ) : (
                                                        <div>
                                                            <label className="block text-sm font-medium">Nombre Direccion:</label>
                                                            <input type="text" value={Address.name} onChange={(e) => setAddress(prev => ({ ...prev, name: e.target.value }))} className="border border-gray-300 rounded px-3 py-1 w-full" />
                                                        </div>
                                                    )}
                                                    <div>
                                                        <label className="block text-sm font-medium">Dirección:</label>
                                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                                            <input type="text" placeholder="Calle*" className="border border-gray-300 rounded px-3 py-1 w-full" value={Address.street}
                                                                onChange={(e) => setAddress(prev => ({ ...prev, street: e.target.value }))} />
                                                            <input type="number" placeholder="Número*" className="border border-gray-300 rounded px-3 py-1 w-full" value={Address.number_street}
                                                                onChange={(e) => setAddress((prev) => ({ ...prev, number_street: e.target.value }))} />
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                                            <input type="text" placeholder="Colonia*" className="border border-gray-300 rounded px-3 py-1 w-full" value={Address.neighborhood}
                                                                onChange={(e) => setAddress((prev) => ({ ...prev, neighborhood: e.target.value }))} />
                                                            <input type="number" placeholder="Código Postal*" className="border border-gray-300 rounded px-3 py-1 w-full" value={Address.zip_code}
                                                                onChange={(e) => setAddress((prev) => ({ ...prev, zip_code: e.target.value }))} />
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                                            <input type="text" placeholder="Ciudad*" className="border border-gray-300 rounded px-3 py-1 w-full" value={Address.city}
                                                                onChange={(e) => setAddress((prev) => ({ ...prev, city: e.target.value }))} />
                                                            <input type="text" placeholder="Estado*" className="border border-gray-300 rounded px-3 py-1 w-full" value={Address.state}
                                                                onChange={(e) => setAddress((prev) => ({ ...prev, state: e.target.value }))} />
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
                                                    {isAddressIncomplete ? (
                                                        <p>Dirección de entrega no disponible</p>
                                                    ) : (
                                                        <>
                                                            {!token ? (<p>Correo: {Email}</p>) : (<p>Nombre: {Address.name}</p>)}
                                                            {!token && (<p>A nombre de: {usrName}</p>)}
                                                            <p>Dirección: {[Address.street, Address.number_street, Address.neighborhood, Address.city, Address.zip_code, Address.state].filter(Boolean).join(', ')}</p>
                                                            {token && (<p>Numero de telefono: {userPhone}</p>)}
                                                        </>
                                                    )}

                                                </div>
                                            )}
                                        </motion.div>)}
                                    {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                                    {Block === "pickup" && !G && (
                                        <motion.div {...motionProps} className="rounded-lg p-4 mt-4 w-full max-w-2xl mx-auto">
                                            <div className="flex items-center justify-between mb-2">
                                                <div className="w-full">
                                                    <h2 className="text-xl font-bold text-gray-800 mb-1">Sucursal</h2>
                                                    <select className="w-full border border-gray-300 rounded-lg py-2 pl-3 pr-8 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                        value={warehouse_id} onChange={(e) => setWarehouseId(e.target.value)} >
                                                        <option value="" disabled hidden>Selecciona una sucursal</option>
                                                        {warehouses.map((w, index) => (<option key={index} value={w.name}> {w.name} </option>))}
                                                    </select>
                                                    {!token && (
                                                        <div className="mt-4 flex flex-col sm:flex-row gap-4">
                                                            <div className="w-full">
                                                                <h2 className="text-sm font-semibold text-gray-700 mb-1">Nombre</h2>
                                                                <input type="text" value={usrName} onChange={(e) => setUsrName(e.target.value)} placeholder="Nombre"
                                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                                            </div>
                                                            <div className="w-full">
                                                                <h2 className="text-sm font-semibold text-gray-700 mb-1">Correo electrónico</h2>
                                                                <input type="email" value={Email} onChange={(e) => setEmail(e.target.value)} placeholder="tuemail@ejemplo.com"
                                                                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="w-full">
                                                <iframe className="w-full h-[350px] border-0" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28800.02586901494!2d-103.44885349273683!3d25.538269203111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x868fdb9ff3fea0a7%3A0x33fa08ff004fe952!2sPinturas%20Acuario!5e0!3m2!1sen!2smx!4v1727979933259!5m2!1sen!2smx"
                                                />
                                            </div>
                                        </motion.div>
                                    )}
                                </>
                            )}
                            {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                            {G && (
                                <motion.div {...motionProps} className={cardClass}>
                                    <h1 className="text-2xl font-bold mb-4 -mt-2">Pago</h1>
                                    <label className="inline-flex items-center cursor-pointer">
                                        <input type="checkbox" checked={C} onChange={toggleInv} className="accent-blue-600 h-5 w-5 cursor-pointer" />
                                        <span className="ml-2 text-sm text-gray-700">Solicitar factura</span>
                                    </label>
                                    <div className="space-y-4">
                                        {C && (
                                            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="mt-4 p-4 border rounded bg-gray-50" >
                                                <p className="text-sm text-gray-700">
                                                    Asegúrate de que tus datos coincidan con los de tu Constancia de Situación Fiscal para evitar errores en la emisión.
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    Nota: Solicitar factura puede incrementar ligeramente el tiempo de procesamiento de tu pedido.
                                                </p>
                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-1"> Nombre o razón social </label>
                                                    <input type="text" placeholder="Ej. Juan Pérez" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-1"> Correo electrónico </label>
                                                    <input type="email" placeholder="Ej. juan.perez@email.com" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-1"> Código postal </label>
                                                    <input type="text" placeholder="Ej. 01234" maxLength={5} inputMode="numeric" className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-1"> RFC </label>
                                                    <input type="text" placeholder="Ej. PEJU800101XXX" maxLength={13} className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200" />
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-semibold text-gray-700 mb-1"> Situacion fiscale </label>
                                                    <input type="text" placeholder="Ej. PEJU800101XXX" maxLength={13} className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200" />
                                                </div>
                                            </motion.div>
                                        )}
                                        <h2 className="text-sm font-semibold text-gray-700">Nombre del titular</h2>
                                        <input value={peyInf.name} onChange={(e) => setPeyInf((prev) => ({ ...prev, name: e.target.value }))} type="text" placeholder="Ej. Juan Pérez*"
                                            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200"
                                        />
                                        <h2 className="text-sm font-semibold text-gray-700">Número de la tarjeta</h2>
                                        <input type="text" inputMode="numeric" pattern="[0-9]{16}" maxLength={16} value={peyInf.num} placeholder="0000 0000 0000 0000*"
                                            onChange={(e) => { const value = e.target.value.replace(/\D/g, "").slice(0, 16); setPeyInf((prev) => ({ ...prev, num: value })); }}
                                            className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200" />
                                    </div>
                                    <br />
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="flex flex-col space-y-1">
                                            <h2 className="text-sm font-semibold text-gray-700">Fecha de vencimiento</h2>
                                            <input value={peyInf.date} type="text" placeholder="MM/AA*" maxLength={5}
                                                onChange={(e) => {
                                                    let value = e.target.value.replace(/\D/g, "").slice(0, 4);
                                                    if (value.length >= 3) { value = value.slice(0, 2) + "/" + value.slice(2); }
                                                    setPeyInf((prev) => ({ ...prev, date: value }));
                                                }}
                                                className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200"
                                            />
                                        </div>
                                        <div className="flex flex-col space-y-1">
                                            <h2 className="text-sm font-semibold text-gray-700">Código de seguridad (CVV)</h2>
                                            <input value={peyInf.ccv} type="text" inputMode="numeric" pattern="[0-9]{3}" maxLength={3} placeholder="000*"
                                                className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-blue-500 transition duration-200"
                                                onChange={(e) => { const value = e.target.value.replace(/\D/g, "").slice(0, 3); setPeyInf((prev) => ({ ...prev, ccv: value })); }}
                                            />
                                        </div>
                                    </div>
                                    <br />
                                    <div className="flex items-center justify-center flex-wrap gap-4 mb-4">
                                        <img src="https://www.paypalobjects.com/webstatic/icon/pp258.png" alt="PayPal" className="h-8 max-w-[100px] object-contain hover:scale-105 transition-transform duration-200" />
                                        <img src="/assets/bankLog/mercadoPago.png" alt="MercadoPago" className="h-8 max-w-[100px] object-contain hover:scale-105 transition-transform duration-200" />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Logo_de_Banregio.svg/960px-Logo_de_Banregio.svg.png" alt="Banregio" className="h-8 max-w-[100px] object-contain hover:scale-105 transition-transform duration-200" />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/BBVA_Bancomer_logo.svg/779px-BBVA_Bancomer_logo.svg.png" alt="BBVA" className="h-8 max-w-[100px] object-contain hover:scale-105 transition-transform duration-200" />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Banco_Santander_Logotipo.svg/238px-Banco_Santander_Logotipo.svg.png" alt="Santander" className="h-8 max-w-[100px] object-contain hover:scale-105 transition-transform duration-200" />
                                    </div>
                                </motion.div>
                            )}
                        </div>
                        {/* ///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////// */}
                        <div className="lg-custom:w-1/3">
                            <div className="p-6 rounded-lg sticky top-4">
                                <motion.div {...motionProps} className={cardClass}>
                                    <h2 className="text-2xl font-bold -mt-1">Resumen</h2>
                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between">
                                            <span title="Pedidos mayores a $999.00 califican para envío gratis"> Gastos de envío <br /> y gestión estimados </span>
                                            {DeliveryCost ? (<span className="font-bold text-green-600">¡Gratis!</span>) : (<span className="font-bold">$99.00</span>)}
                                        </div>
                                        <div className="flex justify-between text-green-600">
                                            <span>Descuento total</span>
                                            <span> -${Discount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2, })} </span>
                                        </div>
                                        <div>
                                            <div className="flex justify-between font-bold text-lg pt-4 border-t">
                                                <span>Total</span>
                                                <span> ${(Total - Discount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2, })} </span>
                                            </div>
                                            <span className="block w-full text-right text-sm text-gray-500"> *Este total incluye IVA (16%) </span>
                                        </div>
                                    </div>
                                    {A && (
                                        <button onClick={() => { setB(true); setA(false); setH(false); setG(true); }} disabled={isDisabled}
                                            className={` bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded w-full transition-colors duration-300 ${isDisabled ? 'opacity-50 cursor-not-allowed' : ''} `} >
                                            Pagar
                                        </button>
                                    )}
                                    {B && (
                                        <div className="flex flex-col sm:flex-row gap-4">
                                            <button onClick={() => { setB(false), setA(true), setH(true), setG(false) }}
                                                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded w-full transition-colors duration-300">
                                                Regresar
                                            </button>
                                            <button disabled={(!peyInf.ccv || !peyInf.date || !peyInf.name || !peyInf.num)} onClick={verificar}
                                                className={`bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded w-full transition-colors duration-300
                                            ${(!peyInf.ccv || !peyInf.date || !peyInf.name || !peyInf.num) ? 'opacity-50 cursor-not-allowed' : ''}`}>
                                                Pedir
                                            </button>
                                        </div>
                                    )}
                                    <button onClick={toggle} className="px-3 py-1 rounded border text-sm text-gray-600 hover:bg-gray-100 transition"> {I ? "On" : "Off"} </button>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </div>
                {E && (
                    <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
                        <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm text-center">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">¡Gracias por tu compra!</h2>
                            <p className="text-gray-600 mb-6"> Tu folio es: <span className="font-mono font-semibold text-gray-800">{odooFolio}</span> </p>
                            <button onClick={() => { window.location.href = "/" }}
                                className="bg-blue-600 hover:bg-blue-700 active:scale-95 transition transform text-white font-semibold py-2 px-6 rounded-full shadow-md" >
                                Volver al inicio
                            </button>
                        </div>
                    </div>
                )}
                {D && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
                            <h2 className="text-xl font-bold mb-4">Confirmacion</h2>
                            <div className="mb-4"> <p>Desea guardar la direccion?</p> </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button type="submit" onClick={() => { handleCreateAddress(), setF(!F) }} className="flex items-center px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600" >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 mr-2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                                    </svg>
                                    Guardar
                                </button>
                                <button type="button" onClick={() => { setD(false), setF(!F) }} className="flex items-center px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600" >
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
            <AlertModal isOpen={missInfo} onClose={() => { setMissInfo(false) }} message={'Falta información'} />
            <AlertModal isOpen={closeMsg} onClose={() => { setD(false), setCloseMsg(false) }} message={'Guardado exitoso'} />
            <AlertModal isOpen={msgErr} onClose={() => { setMsgErr(false) }} message={'Esta direccion ya existe'} />
        </>
    );
};

export default Checkout;