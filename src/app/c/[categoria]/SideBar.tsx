import { use, useEffect,useState } from "react";
import { useFilter } from "./FilterContext";
import { getCategoriesDB } from "@/app/api/requests";

interface Product {
    categ_id:string;
    price:number;
    //metric_unit:string;
}   
interface FetchResponse {
    data: Product[];

}

const SideBar = ()=>{
    const { 
        selectedCategory, 
        setSelectedCategory, 
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        setUnitMeasure
    }=useFilter();
    const [categories, setCategories] = useState<String[]>([]);
    const [unitMeasure] = useState(['kg', 'g', 'l', 'ml', 'unidades', 'm2', 'm3', 'cm3', 'mm3']);   

    const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const price = value ? parseFloat(value) : undefined;
        setMinPrice(price);
    };
 const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        const price = value ? parseFloat(value) : undefined;
        setMaxPrice(price);
    };

    const handleOnChangeCategory = (category:string) => {
        setSelectedCategory(category);
        console.log("Categoria seleccionada:", category);
    }

    const handleKeywordclick = (unit: string)=> {
        setUnitMeasure(unit);
    }
    const handleReset = () => {
        setSelectedCategory('');
        setMinPrice(undefined);
        setMaxPrice(undefined);
        setUnitMeasure('');
        console.log("Filtros reiniciados");
    };
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch('http://127.0.0.1:3030/products/all-db');
                const categorias = await getCategoriesDB();
                console.log("Categorias raw", categorias);
                if (!response.ok) {
                    throw new Error('Algo paso');
                }
                const data: FetchResponse = await response.json();
                
                {/*const uniqueCategories = Array.from(
                    new Set(data.data.map((product) => product.categ_id))
                )*/}
                const uniqueCategories = Array.from(
                    new Set(data.data.map((product) => product.categ_id))
                )
                uniqueCategories.push("TODOS")
                console.log("Categorias unicas", uniqueCategories);

                const categoriasConNombre = uniqueCategories.map((cat) => {
                    const category = categorias.data.find(c => c.odoo_category_id === cat);
                    return category ? category.name : cat; 
                });


                
                console.log("depuracion omg", categorias.data)  
                console.log(categorias);
                console.log("con nombre", categoriasConNombre);
                setCategories(categoriasConNombre);
            
            } catch (error) {
                console.error('Error recuperando las categorias:', error);
            }
        };

        fetchCategories();


    }, []);

    return <div className="w-64 p-5 h-screen">
        <h1 className="text-2xl font-bold mb-10 mt-4">Filtros</h1>
        <div className="flex justify-center items-center">
            <input type="text" className="border-2 mr-2 px-5 py-3 mb-3 w-full" placeholder="min" value={minPrice ?? ""} onChange={handleMinPriceChange} />
            <input type="text" className="border-2 mr-2 px-5 py-3 mb-3 w-full" placeholder="max" value={maxPrice ?? ""} onChange={handleMaxPriceChange} />
        </div>
        {/*categorias*/}
        <div className="mb-5">
            <h2 className="text-xl font-semibold">Categorias</h2>
        </div>
        <section>
        {categories.map((category, index) => (
            <label key={index} className="block mb-2">
                <input type="radio" name="category" value={category.toString()} className="mr-2 w-[16px] h-[16px]" onChange={()=> handleOnChangeCategory(category.toString())}
               checked={selectedCategory === category}
                />
                {category}
            </label>
        ))} 
          <div className="mb-5 mt-4">
            <h2 className="text-xl-font-semibold mb-3"> Unidad de Medida</h2>
            <div>
            {unitMeasure.map((unit, index) => (
                        <label key={index} className="block mb-2">
                            <button name="unit" value={unit.toString()} className="block mb-2 px-4 py-2 w-full text-left border rounded hover:bg-gray-200"
                            onClick={()=> handleKeywordclick(unit)}
                            >
                            {unit}
                            </button>
                        </label>
                    ))} 
            </div>
        </div>
        </section>
      <button onClick={handleReset} className="w-full mb-[4rem] py-2 bg-black text-white rounded mt-5">Reiniciar filtros</button>
      

        </div>

}
export default SideBar;