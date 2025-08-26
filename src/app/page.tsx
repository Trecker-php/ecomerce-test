'use client'

import Catalog from "./components/catalog/CatalogSquare";
import Navbar from "./components/navbar/Navbar";
import BannerCompra from "./components/navbar/Banner";
import Slider from "./components/slider/slider";
import Footer from "./components/footer/Footer";
import Offers from "./components/ofertas/Offers";
// import MSI from "./components/msi/msi";
import Informativa from "./components/informativa/Info";
import Ideas from "./paintIdeas/ideas";

export default function Home() {

  return (
    <div>
      {/* <MSI /> */}
      <Navbar />
      <Slider />
      <BannerCompra/>
      <Catalog />
      <Ideas />     
      <br /><br />
      <div className="flex flex-col items-center justify-center  mx-auto rounded-2xl max-w-3xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-gray-800 leading-tight tracking-tight">Lo que recomendamos</h1>
      </div>
      <br /><br />
      <Offers />
      <Informativa /> {/**  ////////////////////// */}
      <Footer /> 
    </div>
  );
}
