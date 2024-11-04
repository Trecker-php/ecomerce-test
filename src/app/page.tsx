'use client'

import Catalog from "./components/catalog/CatalogSquare";
import Navbar from "./components/navbar/Navbar";
import Slider from "./components/slider/slider";
import Footer from "./components/footer/Footer";
import TopSellers from "./components/top-sellers/TopSellers";
import Informativa from "./components/informativa/Info";
import Offers from "./components/ofertas/Offers";
import MSI from "./components/msi/msi";

export default function Home() {
  return (
    <div>
      <Navbar />
      <MSI />
      <Slider />
      <br />
      {/** Catalogo de productos - ver mas que lleve a la pagina y el producto que lleve al producto directamente */}
      <Catalog />
      {/** Promociones idea de los lentes  */}
      <Offers />
      <TopSellers /> {/**  Idea de nike */}
      <Informativa />
      <Footer /> 
    </div>
  );
}
