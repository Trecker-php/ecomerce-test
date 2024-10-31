import Link from "next/link";

export default function MSI() {
    return (
        <div className="bg-white p-10 md:p-10 grid grid-cols-1 gap-10">
            <div className="text-center">
                <h3 className="text-base font-bold">
                    Obtén MSI, producto exclusivo, envío y devoluciones gratis al ser miembro. <Link href="/i"> Únete.</Link>
                </h3>
            </div>
        </div>
    );
}
