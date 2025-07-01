'use client';
import SubcategoriaPage from "./subcategoriaContent";
import { FilterProvider } from "../FilterContext";

const mainProductos = () => {
  return (
    <FilterProvider>
   <SubcategoriaPage></SubcategoriaPage>
    </FilterProvider>
  );
}

export default mainProductos;