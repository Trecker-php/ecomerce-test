'use client'

import { useState, useEffect } from 'react';

const useWarehouseId = () => {
  const [warehouse_id, setWarehouseIdState] = useState(0);

  // Leer de localStorage al montar
  useEffect(() => {
    const stored = localStorage.getItem('warehouse_id');
    if (stored) {
      const parsed = JSON.parse(stored);
      if (parsed !== warehouse_id) {
        setWarehouseIdState(parsed);
      }
    }
  }, []);

  // Guardar en localStorage al cambiar
  useEffect(() => {
    localStorage.setItem('warehouse_id', JSON.stringify(warehouse_id));
  }, [warehouse_id]);

  // Setter personalizado que también guarda en localStorage
  const setWarehouseId = (value: number) => {
    setWarehouseIdState(value);
    localStorage.setItem('warehouse_id', JSON.stringify(value));
  };

  return [warehouse_id, setWarehouseId] as const;
};

export default useWarehouseId;
