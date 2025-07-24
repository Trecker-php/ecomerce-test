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
                    // {
                    //     name: "Equipo manual",
                    //     link: "/c/herramientas/manuales",
                    //     img: "/assets/catalog/Complementos.png"
                    // },
                    {
                        name: "Equipo electrico",
                        link: "/c/herramientas/electricas",
                        img: "/assets/catalog/Compresores.png"
                    },
                    {
                        name: "Equipo de aplicación",
                        link: "/c/herramientas/medicion",
                        img: "/assets/catalog/Equipo de aplicación.png"
                    }
                ],
                href: "/c/herramientas"
            },
            {
                head: "Accesorios",
                sublink: [
                    {
                        name: "Aerosol",
                        link: "/c/accesorios/pintura",
                        img: "/assets/catalog/aerosol.png"
                    },
                    {
                        name: "Impermeabilizantes",
                        link: "/c/accesorios/herramientas",
                        img: "/assets/catalog/impermeabilizantes.png"
                    },
                    {
                        name: "Alberca",
                        link: "/c/accesorios/hogar",
                        img: "/assets/catalog/Alberca.png"
                    },
                    {
                        name: "Selladore",
                        link: "/c/accesorios/hogar",
                        img: "/assets/catalog/Selladores.png"
                    }
                ],
                href: "/c/accesorios"
            }
        ]
    },
]


// "/assets/catalog/vinilicas.png"
// "/assets/catalog/esmaltes.png"
// "/assets/catalog/madera.png"
// "/assets/catalog/automotriz.png"
// "/assets/catalog/industrial.png"

// "/assets/catalog/Compresores.png"
// "/assets/catalog/Equipo de aplicació
// "/assets/catalog/Complementos.png"

// "/assets/catalog/aerosol.png"
// "/assets/catalog/impermeabilizantes.png"
// "/assets/catalog/Alberca.png"
// "/assets/catalog/Selladores.png"