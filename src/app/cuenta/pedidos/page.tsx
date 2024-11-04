"use client"

import Navbar from "@/app/components/navbar/Navbar";
import { useEffect } from 'react';

export default function PedidoslPage() {
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            window.location.href = '/i';
        }
    }, []);
    return (
        <>
            <Navbar />
            <h1>Pedidos</h1>
        </>
    );
}