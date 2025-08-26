'use client'

import Navbar from "./components/navbar"
import { useEffect } from "react"
import { verifyToken } from '@/app/api/requests';
import { deleteCookie } from 'cookies-next';

export default function AdminPage() {
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (token) {
            verifyToken(token).then((response) => {
                if (!response.success) {
                    localStorage.removeItem("token");
                    deleteCookie("token");
                    window.location.href = "/";
                }
            });
        } else {
            window.location.href = "/unauthorized";
        }
    }, []);
    return (
        <div>
            <Navbar />
            <h1> Bienvenido </h1>
        </div>
    )
}