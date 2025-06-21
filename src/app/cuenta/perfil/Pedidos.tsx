import { useEffect, useState } from "react";
import { getSaleOrders } from '@/app/api/requests';

interface intOrders {
    sale_order_web_id: number;
    folio_ecommerce: string;
    folio_odoo: string;
    date: string;
    total: number;
}
interface intOrdersLines {
    name: number;
    sale_order_web_id: number;
    sale_order_line_id: string;
    product_uom_qty: number;
    price_unit: number;
}

export default function Pedidos() {
    const [selectedOrder, setSelectedOrder] = useState<intOrders | null>(null);
    const [orders, setOrders] = useState<intOrders[]>([]);
    const [orderLines, setOrdersLines] = useState<intOrdersLines[]>([]);

    useEffect(() => {
        const getOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const ords = await getSaleOrders(token);
                const totalsMap = new Map<number, number>();
                ords.data.saleOrdersLines.forEach((line: any) => {
                    const id = line.sale_order_web_id;
                    const subtotal = Number(line.price_unit) * line.product_uom_qty;
                    totalsMap.set(id, (totalsMap.get(id) || 0) + subtotal);
                });

                const ordersWithTotal = ords.data.saleOrders.map((order: any) => ({
                    sale_order_web_id: order.sale_order_web_id,
                    folio_ecommerce: order.folio_ecommerce,
                    folio_odoo: order.folio_odoo,
                    date: order.date,
                    total: totalsMap.get(order.sale_order_web_id) || 0
                })).sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime());

                setOrders(ordersWithTotal);
                setOrdersLines(ords.data.saleOrdersLines);
            } catch (error) {
                console.error('Error fetching orders:', error);
            }
        };
        getOrders();
    }, []);

    useEffect(() => {
        if (selectedOrder) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }, [selectedOrder]);

    return (
        <div className="flex flex-col w-full h-full p-4">
            <h1 className="text-2xl font-bold text-center mb-6">Mis pedidos</h1>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-bold">Pedidos</h2>
            </div>
            <div className="space-y-2">
                {orders.map((order) => (
                    <div key={order.date} className="bg-white p-1 md:p-2 rounded-lg shadow-md flex justify-between items-center" >
                        <div>
                            <h3 className="text-base font-semibold">Folio: {order.folio_odoo}</h3>
                            <div className="flex flex-col md:flex-row md:space-x-4 text-xs text-gray-600">
                                <span>Fecha: {order.date.split('T')[0]}</span>
                                {/* <span>Total: ${(order.total * 1.16).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> */}
                                <span>Total: ${(order.total).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                        </div>
                        <button className="text-blue-600 text-sm font-medium hover:underline" onClick={() => setSelectedOrder(order)} >
                            Ver
                        </button>
                    </div>
                ))}
            </div>
            {selectedOrder && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 overflow-auto">
                    <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold mb-6">Detalles del pedido</h2>
                        {orderLines.filter(line => line.sale_order_web_id === selectedOrder.sale_order_web_id).map(line => (
                            <div key={line.sale_order_line_id} className="flex items-start justify-between py-2" >
                                <div className="flex-1 pr-4 break-words">
                                    <h3 className="font-medium">{line.name}</h3>
                                    <p className="text-sm text-gray-600"> Cantidad: {line.product_uom_qty} </p>
                                </div>
                                <div className="h-auto border-l border-gray-300 mx-4" />
                                <span className="font-semibold whitespace-nowrap"> $ {(line.price_unit * line.product_uom_qty).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} </span>
                            </div>
                        ))}
                        <hr />
                        <div className="flex flex-col items-end text-lg font-bold">
                            <div className="flex justify-between w-full">
                                <span>Total:</span>
                                {/* <span> ${(selectedOrder.total * 1.16).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} </span> */}
                                <span> ${(selectedOrder.total).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} </span>
                            </div>
                            <span className="text-sm font-normal text-gray-500"> *Este total incluye IVA (16%) </span>
                        </div>
                        <br />
                        <button className="w-full bg-black text-white py-2 rounded-md font-bold hover:bg-gray-800 transition duration-300" onClick={() => setSelectedOrder(null)} >
                            Cerrar
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}
