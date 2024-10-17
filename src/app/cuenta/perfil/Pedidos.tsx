export default function Pedidos() {
    return (
        <div className="flex flex-col w-full h-full">
            <h1 className="text-2xl font-bold text-center">Mis pedidos</h1>
            <div className="flex flex-col w-full h-full">
                <div className="flex flex-row justify-between items-center">
                    <h2 className="text-lg font-bold">Pedidos</h2>
                </div>
                <div className="flex flex-col w-full h-full mt-4">
                    <div className="flex flex-row justify-between items-center">
                        <h3 className="text-lg font-bold">Pedido #1</h3>
                        <div className="flex flex-row">
                            <button className="text-blue-500 px-2 py-1 rounded-lg">Ver</button>
                        </div>
                    </div>
                    <p className="text-sm">Fecha: 12/12/2021</p>
                    <p className="text-sm">Total: $123.45</p>
                </div>
            </div>
        </div>
    )
}