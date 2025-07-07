'use client'

import Catalog from "./components/catalog/CatalogSquare";
import Navbar from "./components/navbar/Navbar";
import Slider from "./components/slider/slider";
import Footer from "./components/footer/Footer";
import Offers from "./components/ofertas/Offers";
import MSI from "./components/msi/msi";

export default function Home() {
  return (
    <div>
      <MSI />
      <Navbar />
      <Slider />
      <Catalog />
      <Offers />
      <br />
      <Footer /> 
    
    </div>
  );
}
