import { use, useEffect, useState } from "react";
import { useFilter } from "./FilterContext";
import { getCategoriesDB } from "@/app/api/requests";
import { Button, Slider } from "@mui/material";

interface Product {
    categ_id: string;
    list_price: number;
}
interface FetchResponse {
    data: Product[];

}
const response = await fetch("http://127.0.0.1:3030/products/all-db");

const data: FetchResponse = await response.json();

const SideBar = ({ onClose }: { onClose: () => void }) => {
    const {
        selectedCategory,
        setSelectedCategory,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        setUnitMeasure,
        paramCheck,
        setParamCheck,
        productosVisibles,
        setProductosVisibles,
        xxx,
        setXxx


    } = useFilter();
    const [categories, setCategories] = useState<String[]>([]);
    const [unitMeasure] = useState(["1L", "4L", "19L"]);
    const [priceLimit, setPriceLimit] = useState<number>(10000);
    const [sliderValue, setSliderValue] = useState<number[]>([0, 10000]);


    const handleOnChangeCategory = (category: string) => {
        setSelectedCategory(category);
    }

    const handleKeywordclick = (unit: string) => {
        if (unit.toString() !== "") {

            console.log("else")
            setUnitMeasure(unit);
        }
        else {

            console.log("entro al if", unit, unitMeasure)
            setUnitMeasure("")
        }
    }
    const handleReset = () => {
        setSelectedCategory("TODOS");
        setXxx("")
        setMinPrice(undefined);
        setMaxPrice(undefined);
        setUnitMeasure("");
    };
    useEffect(() => {
        const precios = () => {

            // if (productosVisibles.length == 0) {
            //     console.log(productosVisibles, "ola")
            //     const processedProducts = data.data.map(p => ({
            //         ...p,
            //         price: Math.round(p.list_price * 100) / 100
            //     }));
            //     const prices = processedProducts.map(product => product.price)
            //     const Maxprice = Math.max(...prices);

            //     setPriceLimit(Maxprice)
            //     setMaxPrice(Maxprice);

            // }
                const processedProducts = productosVisibles.map(p => ({
                    ...p,
                    price: Math.round(p.list_price * 100) / 100
                }));
                const prices = processedProducts.map(product => product.price)
                const Maxprice = Math.max(...prices);
                console.log(productosVisibles, "ola else")
                console.log(Maxprice, "maxprice")
                setPriceLimit(Maxprice + 200)

            

        }
        precios();



    }, [productosVisibles])


    useEffect(() => {
        const fetchCategories = async () => {
            try {

                const categorias = await getCategoriesDB();
                if (!response.ok) {
                    throw new Error("Algo paso");
                }


                const uniqueCategories = Array.from(
                    new Set(data.data.map((product) => product.categ_id))
                )
                uniqueCategories.push("TODOS")


                const categoriasConNombre = uniqueCategories.map((cat) => {
                    const category = categorias.data.find((c: any) => c.odoo_category_id === cat);
                    return category ? category.name : cat;
                });
                setCategories(categoriasConNombre);

            } catch (error) {
                console.error("Error recuperando las categorias:", error);
            }
        };

        fetchCategories();


    }, []);
    useEffect(() => {

        setSliderValue([minPrice ?? 0, maxPrice ?? priceLimit]);

    }, [minPrice, maxPrice, priceLimit]);

    return (
        <div className="md:w-72 p-5 max-h-screen scrollbar-hidden sticky top-0 self-start overflow-y-auto overflow-x-hidden bg-white">
            <h1 className="text-2xl font-bold mb-10 mt-4">Filtros</h1>
            <p className="text-sm font-semibold mb-2 text-gray-700">Rango de precio</p>
            <Slider value={sliderValue} valueLabelDisplay="auto" min={0} max={priceLimit} step={100}
                onChange={(_, newValue) => { setSliderValue(newValue as number[]); }}
                onChangeCommitted={(_, newValue) => {
                const [min, max] = newValue as number[];
                setMinPrice(min);
                setMaxPrice(max);
                }} />
            <div className="flex justify-between mt-2 text-sm text-gray-600">
                <span>${sliderValue[0]}</span>
                <span>${sliderValue[1]}</span>
            </div>
            <div className="mb-5"><h2 className="text-xl font-semibold">Categorias</h2></div>
            <section>
                {paramCheck && paramCheck == "pinturas" && (
                    categories.map((category, index) => (
                        <label key={index} className="block mb-2">
                            <input type="radio" name="category" value={category.toString()} className="mr-2 w-[16px] h-[16px]" onChange={() => handleOnChangeCategory(category.toString())}
                                checked={selectedCategory === category}
                            />
                            {category}
                        </label>
                    ))
                )}
                <div className="mb-5 mt-4">
                    <h2 className="text-xl-font-semibold mb-3"> Unidad de Medida</h2>
                        {unitMeasure.map((unit, index) => (
                            <label key={index} className="block mb-2">
                                <button name="unit" value={unit.toString()} onClick={() => {handleKeywordclick(unit), setXxx(unit)}}
                                    className={`btn block mb-2 px-4 py-2 w-full ${unit.toString() === xxx ? "btn-blue" : "btn-gray"}`}>
                                    {unit}
                                </button>
                            </label>
                        ))}
                </div>
            </section>
            <button onClick={onClose} className="w-full py-2 btn-rounded btn-blue rounded mt-4 md:hidden">Aplicar filtros</button>
            <button onClick={handleReset} className="w-full py-2 btn-rounded btn-gray rounded mt-5">Reiniciar filtros</button>
            <button onClick={onClose} className="w-full py-2 btn-rounded btn-blue rounded mt-4 md:hidden">Cerrar</button>
        </div>
    )

}
export default SideBar;