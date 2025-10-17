import { MagnifyingGlassIcon } from "@heroicons/react/24/solid"
import { useState, useEffect } from "react";
import { getCategoriesDB, getProductsDB } from "@/app/api/requests"
import { encontrarCategoria } from "@/app/utils/requests";
import Link from "next/link";
import { Products } from "@/app/api/requests";
import { Category } from "@/app/api/requests";
import { motion, AnimatePresence } from "framer-motion";

type SearchBarProps = {
    openSearch: boolean;
    setIsOpenSearch: (value: boolean) => void;
}

export const SearchBar = ({ openSearch, setIsOpenSearch }: SearchBarProps) => {
    const [Input, SetInput] = useState("")
    const [results, setResults] = useState<Products[]>([])
    const [loading, setLoading] = useState(false);
    const recentSearches = JSON.parse(localStorage.getItem('recents') || '[]');
    const [productsData, setproductsData] = useState({ data: [] } as { data: Products[] });
    const [catData, setCatData] = useState({ data: [] } as { data: Category[] });

    const productosConCategoria = encontrarCategoria(productsData.data, catData.data);
    
    const Search = (value: string): Products[] => {
        const normalizedValue = value.toLowerCase();

        return productosConCategoria
            .filter(product =>
                product.name.toLowerCase().includes(normalizedValue) ||
                product.categoriaNombre.toLowerCase().includes(normalizedValue)
            )
            .slice(0, 6)
            .sort((a, b) => {
                const nombreInicial = value.toLowerCase();
                const aName = a.name.toLowerCase();
                const bName = b.name.toLowerCase();
                const aStarts = aName.startsWith(value) ? 0 : 1;
                const bStarts = bName.startsWith(value) ? 0 : 1;
                return aStarts - bStarts;
            })
    }
    
    useEffect(()=>{
        const get = async() =>{
            const productsData: { data: Products[] } = await getProductsDB();
            const catData: { data: Category[] } = await getCategoriesDB();
            setproductsData(productsData);
            setCatData(catData);
        }
        get();
    },[results.length >0])

    useEffect(() => {
        if (openSearch) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [openSearch]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value
        SetInput(e.target.value)
        const filter = Search(value)
        setResults(filter)
    }

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (Input.trim()) {
            const recientes = JSON.parse(localStorage.getItem('recents') || '[]');
            const newRecent = Input;
            recientes.push(newRecent);
            localStorage.setItem('recents', JSON.stringify(recientes));
            window.location.href = `/pinturas/?query=${encodeURIComponent(Input)}`;
        }
    };

    const reset = () => {
        SetInput("");
        setResults([]);
        setIsOpenSearch(false);
    }

    return (
        <AnimatePresence>
            {openSearch && (
                <>
                    <motion.div
                        initial={{ y: -50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -50, opacity: 0 }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed top-0 left-0 w-full bg-white z-40 shadow-2xl rounded-b-2xl overflow-y-auto p-4 md:p-8">
                        <form onSubmit={handleSubmit} className="w-full max-w-3xl mx-auto mt-20 md:mt-8">
                            <div className="flex items-center gap-2 border rounded-xl px-4 py-3 shadow-inner">
                                <MagnifyingGlassIcon className="w-6 h-6 text-[#035db8] cursor-pointer" />
                                <input type="text" value={Input} onChange={handleChange} placeholder="Buscar" className="w-full outline-none font-medium" />
                            </div>
                            {recentSearches.length > 0 && Input.length === 0 && (
                                <div className="mt-6">
                                    <h2 className="text-lg font-semibold mb-2">Búsquedas recientes</h2>
                                    <ul className="flex flex-wrap gap-2">
                                        {recentSearches.map((search: any, index: any) => (
                                            <li className="bg-gray-200 hover:bg-gray-300 cursor-pointer rounded-full px-4 py-2 text-sm"
                                                key={index} onClick={() => { SetInput(search); setResults(Search(search)); }} >
                                                {search}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </form>
                        <div className="mt-6 w-full max-w-5xl mx-auto">
                            {results.length > 0 && Input.length > 0 && (
                                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                    {loading ? (
                                        <div className="col-span-full flex justify-center items-center py-10">
                                            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent" />
                                        </div>
                                    ) : (results.map((result, id) => (
                                        <Link href={`/${result.categoriaNombre?.toLocaleLowerCase()}/${result.name}${result.uom_id}`} key={id}
                                            className="bg-white rounded-xl shadow hover:shadow-md transition flex overflow-hidden" >
                                            <img src={result.img} alt={result.name} className="object-cover w-40 h-40 duration-300 hover:scale-105" />
                                            <div className="p-3 flex flex-col gap-1">
                                                <span className="font-semibold">{result.name}</span>
                                                <span className="font-bold text-blue-600">
                                                    ${result.list_price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </span>
                                            </div>
                                        </Link>
                                    ))
                                    )}
                                </div>
                            )}
                            {results.length === 0 && Input.length > 0 && (
                                <div className="flex justify-center items-center py-20">
                                    <h1 className="text-lg font-semibold text-gray-500">No hay resultados</h1>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    )
}

    // return (
    //     <div className="relative w-fit">
    //         <>
    //             <div className={`fixed top-0 left-0 w-full h-full bg-black z-30 transition-opacity duration-300${openSearch ? "opacity-50" : "opacity-0 pointer-events-none"}`} />
    //             <div className={`fixed top-0  left-0 w-full md:h-1/2 h-full max-h-[800px]  md:max-h-[400px] bg-white z-40 
    //                     md:flex md:flex-col flex-row items-center justify-start shadow-lg  overflow-y-auto overflow-x-hidden md:overflow-hidden 
    //                     ${openSearch ? "opacity-100 translate-y-50 " : "opacity-0 translate-y-10 pointer-events-none"}`}>
    //                 <button className="absolute top-0 left-0 rounded-lg font-bold mt-5 ml-6 text-lg w-20  drop-shadow-sm " onClick={() => { reset(); }}>Cerrar</button>
    //                 <form onSubmit={handleSubmit} className="w-full px-4 max-w-4xl">
    //                     <div className="w-full px-4 max-w-4xl">
    //                         <div className="flex items-center mt-20 gap-2 w-full bg-slate-50 border border-opacity-1  md:mt-2 rounded-xl px-4 py-2 shadow-sm">
    //                             <MagnifyingGlassIcon className="w-6 h-6 text-[#035db8] cursor-pointer" />
    //                             <input type="text" value={Input} onChange={handleChange} placeholder="Buscar" className="w-full  bg-transparent outline-none font-bold" />
    //                         </div>
    //                         <div >
    //                             {recentSearches.length > 0 && Input.length == 0 && (
    //                                 <div className="mt-4">
    //                                     <h2 className="text-xl font-bold mb-2">Búsquedas recientes</h2>
    //                                     <ul className="list-disc  pl-5">
    //                                         {recentSearches.map((search: string, index: number) => (
    //                                             <li key={index} className="text-black hover:text-gray-600 text-lg cursor-pointer list-none rounded-md p-2 hover:bg-gray-200"
    //                                                 onClick={() => { SetInput(search); setResults(Search(search)); }}>
    //                                                 {search}
    //                                             </li>
    //                                         ))}
    //                                     </ul>
    //                                 </div>
    //                             )}
    //                         </div>
    //                     </div>
    //                 </form>
    //                 {results.length > 0 && Input.length > 0 && (
    //                     <div className="transform transition-all duration-300 ease-in-out results-list z-40 w-full flex flex-col md:flex-row right-0 h-auto sm:h-full shadow-md rounded-md bg-white drop-shadow-sm" >
    //                         <div className="md:w-2/5 w-full top-0 h-1/5 md:h-full left-0 md:p-8 flex mb-8 flex-col md:items-center items-start ml-5 mt-4 md:mt-0 md:ml-0 text-center gap-4 md:gap-6">
    //                             <h1 className=" text-gray-100 text-lg">Sugerencias </h1>
    //                             <h2 className="font-bold ">Sugerencia 1</h2>
    //                             <h2 className="font-bold ">Sugerencia 2</h2>
    //                             <h2 className="font-bold ">Sugerencia 3</h2>
    //                             <h2 className="font-bold ">Sugerencia 4</h2>
    //                         </div>
    //                         <div className=" w-full md:gap-4 md:px-4 md:py-6 md:flex flex-row grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-4   md:mb-2 md:right-0 h-auto  lg:overflow-x-auto">
    //                             {loading ? (
    //                                 <div className="flex justify-center items-center w-full h-40">
    //                                     <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
    //                                 </div>
    //                             ) : (
    //                                 results.map((result, id) => (
    //                                     <Link href={`/c/${result.categ_id}/industriales/${result.Id}`} className="w-full max-w-[200px] min-w-[200px] p-2 flex flex-col justify-start">
    //                                         <img src={result.img} alt={result.name} className="w-auto object-cover rounded" style={{ aspectRatio: '1/1' }} />
    //                                         <div className=" hover:bg-gray-300 cursor-pointer text-left font-bold text-lg 2xl:text-sm " key={id}>{result.name}</div>
    //                                         <h1 className="text-left text-gray-100 text-base break-words">Resultado de busqueda</h1>
    //                                         <h1 className="text-left font-bold text-lg gap-2 mt-2 break-words">{result.list_price}</h1>
    //                                     </Link>
    //                                 )))
    //                             }
    //                         </div>
    //                     </div>
    //                 )}
    //                 {results.length === 0 && Input.length > 0 && (<div className="w-full h-full flex items-center justify-center"><h1>No hay resultados</h1></div>)}
    //             </div>
    //         </>
    //     </div>
    // )}
