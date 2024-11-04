import { useState } from "react";
import { links } from "./MyLinks";
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const NavLinks = () => {
    const [heading, setHeading] = useState("");
    const [subHeading, setSubHeading] = useState("");
    const [openSubMenus, setOpenSubMenus] = useState<{ [key: string]: boolean }>({});

    const toggleSubMenu = (head: string) => {
        setOpenSubMenus((prev) => ({
            ...prev,
            [head]: !prev[head],
        }));
    };

    return (
        <>
            {links.map((link) => (
                <div key={link.name} className="px-3 text-left md:cursor-pointer group">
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
                            <div className={`md:absolute md:top-20 ${heading === link.name ? "block" : "hidden"} md:group-hover:block z-10`}>
                                <div className="py-3 md:hidden">
                                    <div className="w-4 h-4 left-3 absolute mt-1 bg-white rotate-45"></div>
                                </div>
                                <div className="bg-white p-5 grid grid-cols-1 md:grid-cols-3">
                                    {link.sublinks.map((mysublinks, index) => (
                                        <div key={mysublinks.head} className="mb-4 mt-4">
                                            <h1 className="text-lg font-semibold flex justify-between items-center">
                                                <Link href={mysublinks.href}>{mysublinks.head}</Link>
                                                <span className="text-xl md:hidden inline" onClick={() => toggleSubMenu(mysublinks.head)}>
                                                    {openSubMenus[mysublinks.head] ? (
                                                        <ChevronUpIcon className="w-6 h-6" />
                                                    ) : (
                                                        <ChevronDownIcon className="w-6 h-6" />
                                                    )}
                                                </span>
                                            </h1>
                                            <ul className={`${openSubMenus[mysublinks.head] ? "block" : "hidden"} md:block`}>
                                                {mysublinks.sublink.map((slink) => (
                                                    <li key={slink.name} className="text-sm text-gray-600 my-2.5">
                                                        <Link href={slink.link} className="hover:text-[#e0024d]">
                                                            {slink.name}
                                                        </Link>
                                                    </li>
                                                ))}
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
