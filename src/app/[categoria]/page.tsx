'use client';
import { FilterProvider } from "./FilterContext";
import Pinturas from "./pinturas";

const mainProductos = () => {
  return (
    <FilterProvider>
        <Pinturas ></Pinturas>
    </FilterProvider>
  );
}

export default mainProductos;