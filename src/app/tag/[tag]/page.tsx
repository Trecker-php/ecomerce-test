"use client"
import { getProductsByTag } from "@/app/api/requests";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";



const tags = () => {
    const url = useParams()
    const param = url.tag
    const [Products, setProducts] = useState<any[]>([])

    useEffect(() => {
        const tag = async () => {
            const products = await getProductsByTag(param.toString());
            setProducts(products.data)

        }
        tag();
    }, [param])


    return (
        <div>
            <div className="flex justify-center items-center mt-10">
                <div className="rounded-xl shadow-lg h-1/2 w-1/2 grid grid-cols-2">
                    {Products.map((product: any) => (
                        <div key={product.id}>
                            <h1>{product.name}</h1>
                            <img src={product.img} alt={product.name} />
                        </div>
                    ))}

                </div>
            </div>


        </div>
    )
}

export default tags