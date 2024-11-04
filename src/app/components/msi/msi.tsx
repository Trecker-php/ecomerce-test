import Link from "next/link";

export default function MSI() {
    return (
        <div className="bg-[#1581f4] p-5 md:p-5 grid grid-cols-1 gap-5">
            <div className="text-center">
                <h3 className="text-base font-bold text-[#fff]">
                    Obtén MSI, producto exclusivo, envío y devoluciones gratis al ser miembro. <Link href="/i"> Únete.</Link>
                </h3>
            </div>
        </div>
    );
}
