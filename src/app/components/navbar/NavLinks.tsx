import { useEffect, useState } from "react";
import { links } from "./MyLinks";
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const NavLinks = () => {
    const [heading, setHeading] = useState("");
    const [subHeading, setSubHeading] = useState("");
    const [openSubMenus, setOpenSubMenus] = useState<{ [key: string]: boolean }>({});
    const [isNavbarVisible, setIsNavbarVisible] = useState(true);

    const toggleSubMenu = (head: string) => {
        setOpenSubMenus((prev) => ({
            ...prev,
            [head]: !prev[head],
        }));
    };

    //Para ocultar el navbar al scrollear
    useEffect(() => {
        let lastscrollY = window.scrollY;
        const controllNavbar = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastscrollY && currentScrollY > 100) {
                setIsNavbarVisible(false);
            } else {
                setIsNavbarVisible(true);
            }
        };

        window.addEventListener("scroll", controllNavbar);
        return () => window.removeEventListener("scroll", controllNavbar);
    }
    , []);

    console.log("heading",heading)    
    return (
        <>
            {links.map((link) => (
                <div key={link.name} className="px-3 text-left md:cursor-pointer group">
                    <h1
                        className="py-5 flex justify-between items-center md:pr-0 pr-5 group"
                        /*
                        Hace que cuando le des click a la navbar se quede abierta, y pues con el hover eso parece un error
                        onClick={() => {
                            setHeading(heading !== link.name ? link.name : "");
                            setSubHeading("");
                        }}
                            */
                    >
                        <span className="md:inline font-bold text-[#035db8]">{link.name}</span>
                        <span className="text-xl md:hidden inline">
                            {heading === link.name ? (
                                <ChevronUpIcon className="w-6 h-6" />
                            ) : (
                                <ChevronDownIcon className="w-6 h-6" />
                            )}
                        </span>
                        <span className="text-xl md:mt-1 md:ml-2 md:block hidden group-hover:rotate-180 group-hover:-mt-2">
                            <ChevronDownIcon className="w-6 h-6" />
                        </span>
                    </h1>
                    
                    {link.submenu && (
                        <div>
                            {/* ${heading === link.name ? "block" : "hidden"} con hidden no puedes renderizar animaciones*/}                            
                        <div className={`md:absolute md:origin-top-right md:top-20 md:group-hover:block md:z-10 md:transform md:transition-all duration-300 ease-in-out group-hover:scale-y-100 group-hover:opacity-100 pointer-events-none
                            ${heading === link.name ? "opacity-100 scale-y-100" : "opacity-0 scale-y-0 group-hover:pointer-events-auto"} 
                            ${isNavbarVisible ? "" : "invisible pointer-events-none"}
                            `}>
                            <div className="py-3 md:hidden">
                                <div className="w-4 h-4 left-3 absolute mt-1 bg-white rotate-45"></div>
                            </div>
                            <div className="bg-white p-5">
                                {link.sublinks.map((mysublinks, index) => (
                                    <div key={mysublinks.head} className="mb-8">
                                        <h1 className="text-lg font-semibold flex justify-between items-center pb-3">
                                            <Link href={mysublinks.href}>{mysublinks.head}</Link>
                                            <span className="text-xl md:hidden inline" onClick={() => toggleSubMenu(mysublinks.head)}>
                                                {openSubMenus[mysublinks.head] ? (
                                                    <ChevronUpIcon className="w-6 h-6" />
                                                ) : (
                                                    <ChevronDownIcon className="w-6 h-6" />
                                                )}
                                            </span>
                                        </h1>
                                        <ul className={`${openSubMenus[mysublinks.head] ? "block" : "hidden"} md:block `}>
                                            <div className="grid grid-flow-col auto-cols-[150px] gap-4  py-4">
                                                {mysublinks.sublink.map((slink) => (
                                                    <li key={slink.name} className='text-sm text-gray-600 text-center 
                                                    transform transition-all duration-300  hover:scale-105 
                                                     ' 
                                                    
                                                    >
                                                        <Link href={slink.link} className="hover:text-[#e0024d] flex flex-col items-center">
                                                            {slink.img && (
                                                                <img
                                                                    src={slink.img}
                                                                    alt={slink.name}
                                                                    className="w-full h-32 object-cover rounded-md mb-2"
                                                                />
                                                            )}
                                                            <span>{slink.name}</span>
                                                        </Link>
                                                    </li>
                                                ))}
                                            </div>
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    )}
                </div>
            ))}
        </>
    );
};

export default NavLinks;
