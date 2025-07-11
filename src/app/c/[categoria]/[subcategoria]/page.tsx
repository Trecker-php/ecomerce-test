'use client';
import SubcategoriaPage from "./subcategoriaContent";
import { FilterProvider } from "../FilterContext";
import Pinturas from "../pinturas";
import { useParams } from "next/navigation";

const { categoria } = useParams();

const mainProductos = () => {
  return (
    <FilterProvider>
    <Pinturas setcategory="ACUARIO" ></Pinturas>
    </FilterProvider>
  );
}

export default mainProductos;