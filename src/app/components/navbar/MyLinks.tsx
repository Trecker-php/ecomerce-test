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
                        name: "ITP",
                        link: "/ITP",
                        img: "/assets/catalog/industrial.png"
                    },
                    {
                        name: "VINILICA",
                        link: "/VINILICA",
                        img: "/assets/catalog/vinilicas.png"
                    },
                    {
                        name: "MASTER",
                        link: "/MASTER",
                        img: "/assets/catalog/automotriz.png"

                    },
                    {
                        name: "ACUARIO",
                        link: "/ACUARIO",
                        img: "/assets/catalog/madera.png"
                    },
                    {
                        name: "MASTER PRUEBA",
                        link: "/MASTER",
                        img: "/assets/catalog/esmaltes.png"
                    }
                ],
                href: "/pinturas"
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