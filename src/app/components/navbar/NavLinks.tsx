import { useState } from "react";
import { links } from "./MyLinks";
import { ChevronUpIcon, ChevronDownIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

const NavLinks = () => {
    const [heading, setHeading] = useState("");
    const [subHeading, setSubHeading] = useState("");

    return (
        <>
            {links.map((link) => (
                <div key={link.name} className="px-3 text-left md:cursor-pointer group">
                    <h1
                        className="py-7 flex justify-between items-center md:pr-0 pr-5 group"
                        onClick={() => {
                            setHeading(heading !== link.name ? link.name : "");
                            setSubHeading("");
                        }}
                    >
                        <span className="md:hidden">
                            <Link href="/productos">
                                {link.name}
                            </Link>
                        </span>
                        <span className="hidden md:inline">                            
                                {link.name}
                        </span>
                        <span className="text-xl md:hidden inline">
                            {heading === link.name ? (
                                <ChevronUpIcon className="w-6 h-6 hidden md:inline" />
                            ) : (
                                <ChevronDownIcon className="w-6 h-6 hidden md:inline" />
                            )}
                        </span>
                        <span className="text-xl md:mt-1 md:ml-2 md:block hidden group-hover:rotate-180 group-hover:-mt-2">
                            <ChevronDownIcon className="w-6 h-6" />
                        </span>
                    </h1>

                    {link.submenu && (
                        <div>
                            <div className="absolute top-20 hidden group-hover:md:block hover:md:block z-10">
                                <div className="py-3">
                                    <div className="w-4 h-4 left-3 absolute mt-1 bg-white rotate-45"></div>
                                </div>
                                <div className="bg-white p-5 grid grid-cols-3 gap-10">
                                    {link.sublinks.map((mysublinks, index) => (
                                        <div key={mysublinks.head} className={`mb-4 mt-4`}>
                                            <Link href={mysublinks.href}> <h1 className="text-lg font-semibold">{mysublinks.head}</h1> </Link>
                                            <ul>
                                                {mysublinks.sublink.map((slink) => (
                                                    <li key={slink.name} className="text-sm text-gray-600 my-2.5">
                                                        <Link href={slink.link} className="hover:text-primary-300">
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
