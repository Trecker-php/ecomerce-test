const img =  "https://images.ctfassets.net/ihx0a8chifpc/5iTQd3JcC5e0703zBMnxN7/ef1a5690c4813e71731171bd75a43dd6/placeholders.dev-1280x720.png?w=1920&q=60&fm=webp"
export const links = [
    {
        name: "Productos",
        submenu: true,
        sublinks: [
            {
                head: "Pinturas",
                sublink: [
                    {
                        name: "Pinturas industriales",
                        link: "/c/pinturas/industriales",
                        img: "/assets/catalog/industrial.png"
                    },
                    {
                        name: "Pinturas para el hogar",
                        link: "/c/pinturas/hogar",
                        img: "/assets/catalog/vinilicas.png"
                    },
                    {
                        name: "Pinturas automotrices",
                        link: "/c/pinturas/automotrices",
                        img: "/assets/catalog/automotriz.png"

                    },
                    {
                        name: "Pinturas para madera",
                        link: "/c/pinturas/madera",
                        img: "/assets/catalog/madera.png"
                    },
                    {
                        name: "Pinturas para metal",
                        link: "/c/pinturas/metal",
                        img: "/assets/catalog/esmaltes.png"
                    }
                ],
                href: "/c/pinturas"
            },
            {
                head: "Herramientas",
                sublink: [
                    {
                        name: "Herramientas manuales",
                        link: "/c/herramientas/manuales",
                        img: ""
                    },
                    {
                        name: "Herramientas electricas",
                        link: "/c/herramientas/electricas",
                        img: ""
                    },
                    {
                        name: "Herramientas de medición",
                        link: "/c/herramientas/medicion",
                        img: ""
                    }
                ],
                href: "/c/herramientas"
            },
            {
                head: "Accesorios",
                sublink: [
                    {
                        name: "Accesorios para pintura",
                        link: "/c/accesorios/pintura",
                        img: ""
                    },
                    {
                        name: "Accesorios para herramientas",
                        link: "/c/accesorios/herramientas",
                        img: ""
                    },
                    {
                        name: "Accesorios para el hogar",
                        link: "/c/accesorios/hogar",
                        img: ""
                    }
                ],
                href: "/c/accesorios"
            }
        ]
    },
]