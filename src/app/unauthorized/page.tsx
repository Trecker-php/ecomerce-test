"use client"
import React, { useEffect, useState } from 'react';

const UnauthorizedPage = () => {
  const [timer,setimer] = useState(5)


  useEffect(() => {
  let interval = setInterval(() => {
    setimer((prev) => {
      if(prev ==1){
        clearInterval(interval)
        window.location.href = "/"
        return 0
      }
      return prev-1
    })



  }, 1000);
  return () =>clearInterval(interval);
  },[])


  return (
    <div>
      <div className='bg-white shadow-md rounded-lg p-6 max-w-md mx-auto mt-20'>
        <h1>403 - No tienes permiso para acceder a esta página</h1>
        <p>Por favor, contacta a un administrador si crees que esto es un error.</p>
        <p>Redirigiendo a la página de inicio en </p>
        <h1  className='text-red-500 text-lg'> {timer} </h1>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
