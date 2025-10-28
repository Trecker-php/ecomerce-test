import { createContext,useContext,useState, ReactNode } from "react";
import { Products } from "../api/requests";
interface FilterContextType {
    selectedCategory: string;
    setSelectedCategory: (category: string) => void;
    minPrice: number | undefined;
    setMinPrice: (price: number | undefined) => void;
    maxPrice: number | undefined;
    setMaxPrice: (price: number | undefined) => void;
    unitMeasure: string;
    setUnitMeasure: (unit: string) => void;
    paramCheck: string;
    setParamCheck: (param: string) => void;
    productosVisibles: Products[];
    setProductosVisibles: (productos: Products[]) => void;
    xxx: string;
    setXxx: (xxx: string) => void;
}
const FilterContext = createContext<FilterContextType | undefined>(undefined);

export const FilterProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [selectedCategory, setSelectedCategory] = useState<string>("");
    const [minPrice, setMinPrice] = useState<number | undefined>(undefined);
    const [maxPrice, setMaxPrice] = useState<number | undefined>(undefined);
    const [unitMeasure, setUnitMeasure] = useState<string>('');
    const [xxx, setXxx] = useState("");

    const [paramCheck, setParamCheck] = useState<string>(''); 
    const [productosVisibles, setProductosVisibles] = useState<Products[]>([]);
    
    return <FilterContext.Provider value={{
        selectedCategory,
        setSelectedCategory,
        minPrice,
        setMinPrice,
        maxPrice,
        setMaxPrice,
        unitMeasure,
        setUnitMeasure,
        paramCheck,
        setParamCheck,
        productosVisibles,
        setProductosVisibles,
        xxx,
        setXxx,
    }}>
        {children}
    </FilterContext.Provider>;

}

export const useFilter = () => {
    const context = useContext(FilterContext);
    if (!context) {
        throw new Error('useFilter must be used within a FilterProvider');
    }
    return context;
}