"use client"

import Navbar from "@/app/components/navbar/Navbar";
import { useEffect } from 'react';

export default function PedidoslPage() {
    useEffect(() => {
        const verifyToken = async () => {
            const response = await fetch('http://localhost:3030/auth/verify-token', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ token: localStorage.getItem('token') }),
            });

            const result = await response.json();

            if (!result.success) {
                window.location.href = '/i';
            }
        };
        verifyToken();
    }, []);
    return (
        <>
            <Navbar />
            <h1>Pedidos</h1>
        </>
    );
}