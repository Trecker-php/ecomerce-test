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
    const [lastunit,setlastunit] = useState("")

    const handleOnChangeCategory = (category: string) => {
        setSelectedCategory(category);
    }

    const handleKeywordclick = (unit: string) => {
        if (lastunit === "" || lastunit !== unit) {
            setUnitMeasure(unit);
            setXxx(unit)
            setlastunit(unit)
            console.log("if", unit)
        }
        else if (lastunit.includes(unit)) {
            setUnitMeasure("")
            setXxx("")
            setlastunit("")
            console.log("else", unit)
        }
        else{

        }
    }
    const handleReset = () => {
        setSelectedCategory("TODOS");
        setXxx("")
        setlastunit("")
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
            <section>
                {paramCheck && paramCheck === "pinturas" && (
                    <>
                        <div className="mb-5">
                            <h2 className="text-xl font-semibold">Categorias</h2>
                        </div>
                        {categories.map((category, index) => (
                            <label key={index} className="block mb-2">
                                <input
                                    type="radio"
                                    name="category"
                                    value={category.toString()}
                                    className="mr-2 w-[16px] h-[16px]"
                                    onChange={() => handleOnChangeCategory(category.toString())}
                                    checked={selectedCategory === category}
                                />
                                {category}
                            </label>
                        ))}
                    </>
                )}
                <div className="mb-5 mt-4">
                    <h2 className="text-xl-font-semibold mb-3"> Unidad de Medida</h2>
                    {unitMeasure.map((unit, index) => (
                        <label key={index} className="block mb-2">
                            <button name="unit" value={unit.toString()} onClick={() => { handleKeywordclick(unit) }}
                                className={`relative w-full px-12 py-2 text-lg font-semibold text-black rounded border-2 shadow-[0_0_10px_rgba(0,255,255,0.3)] hover:scale-105 active:scale-90
                                 ${unit.toString() === xxx ? "transition 200 ease-linear btn-gray" : " transition 300 ease-linear btn-blue"}`}>
                                <span className="absolute inset-[-4px] border-4 border-cyan-400 animate-pulseOut opacity-0 rounded-md"></span>
                                {unit}
                            </button>
                        </label>
                    ))}
                </div>
            </section>
         
            <button onClick={onClose} className="relative w-full md:hidden transition-all duration-300 hover:scale-105 active:scale-90 active:bg-[#1d6897] px-12 py-2 text-lg font-semibold text-black rounded bg-acuario-blue border-2 border-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.3)] ">
                <span className="absolute inset-[-4px] border-4 border-cyan-400 animate-pulseOut opacity-0 rounded-md "></span>
                Aplicar filtros
            </button>
            <button onClick={handleReset} className="relative w-full  transition-all duration-300 hover:scale-105 active:scale-90 active:bg-[#1d6897] px-12 py-2 text-lg font-semibold text-black rounded bg-acuario-blue border-2 border-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.3)] ">
                <span className="absolute inset-[-4px] border-4 border-cyan-400 animate-pulseOut opacity-0 rounded-md "></span>
                Reiniciar filtros
            </button>

            <button onClick={onClose} className="relative w-full  md:hidden  transition-all duration-300 hover:scale-105 active:scale-90 active:bg-[#1d6897] px-12 py-2 text-lg font-semibold text-black rounded bg-acuario-blue border-2 border-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.3)] ">
                <span className="absolute inset-[-4px] border-4 border-cyan-400 animate-pulseOut opacity-0 rounded-md "></span>
                Cerrar
            </button>

        </div>
    )

}
export default SideBar;