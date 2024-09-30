'use client'

import Catalog from "./catalog/CatalogSquare";
import Navbar from "./navbar/Navbar";
import Slider from "./slider/slider";
import Footer from "./footer/Footer";
import TopSellers from "./top-sellers/TopSellers";
import Offers from "./ofertas/Offers";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Slider />
      <br />
      {/** Catalogo de productos - ver mas que lleve a la pagina y el producto que lleve al producto directamente */}
      <Catalog />
      {/** Promociones idea de los lentes  */}
      <Offers />
      <TopSellers /> {/**  Idea de nike */}
      <Footer /> 
    </div>
  );
}
