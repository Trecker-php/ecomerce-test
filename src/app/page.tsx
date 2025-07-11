'use client'

import Catalog from "./components/catalog/CatalogSquare";
import Navbar from "./components/navbar/Navbar";
import BannerCompra from "./components/navbar/Banner";
import Slider from "./components/slider/slider";
import Footer from "./components/footer/Footer";
import Offers from "./components/ofertas/Offers";
// import MSI from "./components/msi/msi";
import Informativa from "./components/informativa/Info";

export default function Home() {
  return (
    <div>
      {/* <MSI /> */}
      <Navbar />
      <Slider />
      <BannerCompra/>
      <Catalog />
      <Offers />
      <Informativa /> {/**  ////////////////////// */}
      <Footer /> 
    </div>
  );
}
