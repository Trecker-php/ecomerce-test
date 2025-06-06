import { useEffect, useState } from "react";
import { links } from "./MyLinks";
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import Link from "next/link";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";
import { ChevronRightIcon } from "@heroicons/react/16/solid";

interface NavProps {
    heading: string;
    setHeading: (value: string) => void;
    regresar: boolean;
    handleRegresar: () => void;
    openSubMenus: { [key: string]: boolean };
    setOpenSubMenus: React.Dispatch<React.SetStateAction<{ [key: string]: boolean }>>;
    
}
const NavLinks : React.FC<NavProps> =({
    heading,
    setHeading,
    regresar,
    handleRegresar,
    openSubMenus,
    setOpenSubMenus
}) => {
    const [subHeading, setSubHeading] = useState("");
    const [isNavbarVisible, setIsNavbarVisible] = useState(true);

    const [hideMenu,setHideMenu] = useState(false);

    const toggleSubMenu = (head: string) => {
        setOpenSubMenus((prev) => ({
            ...prev,
            [head]: !prev[head],
        }));
    };

     console.log("submenu",openSubMenus)

    
    return (
        <>
            {links.map((link) => (
               
                <div key={link.name} className="px-3 text-left ">

                    <h1
                        className="py-5 flex justify-between items-center md:pr-0 pr-5 group"
                        onClick={() => {
                            setHeading(heading !== link.name ? link.name : "");
                            setSubHeading("");
                        }}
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

                            <div className={`fixed top-14 right-0 w-full h-full  bg-white transition-all duration-300 ease-in-out
                                ${heading === link.name ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}
                                `}>
                            <div className="bg-white p-5 w-full flex-1 ">
                                {link.sublinks.map((mysublinks, index) => (
                                    <div key={mysublinks.head} className={`mb-8 w-full h-full 
                                        ${regresar ? handleRegresar()  : "translate-x-0 opacity-100" }
                                        `}>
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
                                         
                                            <ul className={` w-full  bg-white left-0
                                             ${openSubMenus[mysublinks.head] ? 'max-h-screen opacity-100' : 'max-h-0 overflow-hidden opacity-0'}
                                            $`}>
                                           <div className={`w-full h-full  transition-all duration-300 ease-in-out 
                                               ${openSubMenus[mysublinks.head] ? " opacity-100" : "opacity-0"}`}>

                                                {mysublinks.sublink.map((slink) => (
                                                   <li key={slink.name} className=' text-m text-gray-600 font-semibold items-center p-3 '>
                                                        <Link href={slink.link} className="w-full h-full hover:text-[#e0024d] items-center"> 
                                                            <span className="flex gap-2 w-full">{slink.name}
                                                                <ChevronRightIcon className="w-6 h-6" />
                                                            </span>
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
