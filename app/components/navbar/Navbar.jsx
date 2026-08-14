"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";

import navbar_logo from "../../images/Nav_logo.png";

const navItems = [
    { name: "Destinations", href: "#" },
    { name: "Hotels", href: "#" },
    { name: "Flights", href: "#" },
    { name: "Bookings", href: "#" },
];

const LANGUAGES = [
    { code: "EN", label: "English" },
    { code: "BN", label: "বাংলা" },
    { code: "HI", label: "हिन्दी" },
];

const Navbar = () => {
    const [active, setActive] = useState("signup");
    const [open, setOpen] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
    const [mobileLanguageOpen, setMobileLanguageOpen] = useState(false);
    const [selected, setSelected] = useState(LANGUAGES[0]);

    const languageRef = useRef(null);

    // Close desktop language dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (
                languageRef.current &&
                !languageRef.current.contains(e.target)
            ) {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenu) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenu]);

    // Close mobile menu with Escape key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setMobileMenu(false);
                setMobileLanguageOpen(false);
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    const handleNavClick = () => {
        setMobileMenu(false);
        setMobileLanguageOpen(false);
    };

    const handleLanguageSelect = (lang) => {
        setSelected(lang);
        setOpen(false);
        setMobileLanguageOpen(false);
    };

    return (
        <>
            <header className="relative z-50 w-full bg-white">
                <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                    {/* Logo */}
                    <a
                        href="#"
                        className="shrink-0"
                        onClick={handleNavClick}
                    >
                        <Image
                            className="h-auto w-28.75"
                            src={navbar_logo}
                            alt="Logo"
                            priority
                        />
                    </a>

                    {/* ================= DESKTOP NAV ================= */}
                    <div className="hidden items-center gap-8 md:flex lg:gap-10">
                        {navItems.map((item) => (
                            <a
                                key={item.name}
                                href={item.href}
                                className="relative cursor-pointer text-[16px] font-normal leading-none text-[#212832] transition-colors duration-200 hover:text-[#DF6951] lg:text-[17px]"
                            >
                                {item.name}
                            </a>
                        ))}
                    </div>

                    {/* ================= DESKTOP ACTIONS ================= */}
                    <div className="hidden items-center gap-3 md:flex lg:gap-5">
                        {/* Login / Signup */}
                        <div className="flex items-center gap-1">
                            <button
                                type="button"
                                onClick={() => setActive("login")}
                                className={`cursor-pointer rounded-[5px] border px-4 py-2 text-[16px] font-medium leading-none transition-all duration-200 lg:px-5 lg:py-2.5 lg:text-[17px] ${active === "login"
                                    ? "border-[#212832]"
                                    : "border-transparent hover:border-[#212832]"
                                    }`}
                            >
                                Login
                            </button>

                            <button
                                type="button"
                                onClick={() => setActive("signup")}
                                className={`cursor-pointer rounded-[5px] border px-4 py-2 text-[16px] font-medium leading-none transition-all duration-200 lg:px-5 lg:py-2.5 lg:text-[17px] ${active === "signup"
                                    ? "border-[#212832]"
                                    : "border-transparent hover:border-[#212832]"
                                    }`}
                            >
                                Sign up
                            </button>
                        </div>

                        {/* Language */}
                        <div
                            ref={languageRef}
                            className="relative"
                        >
                            <button
                                type="button"
                                onClick={() => setOpen((prev) => !prev)}
                                aria-expanded={open}
                                className="flex cursor-pointer items-center gap-2 rounded-xl bg-[#FCEDD9] px-4 py-2 text-[16px] font-medium leading-none text-[#212832] transition-colors duration-200 hover:bg-[#F8E3C4] lg:px-5 lg:py-2.5 lg:text-[17px]"
                            >
                                <span>{selected.code}</span>

                                <ChevronDown
                                    size={18}
                                    className={`transition-transform duration-200 ${open ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {open && (
                                <ul className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-xl bg-[#FCEDD9] p-1 shadow-xl ring-1 ring-black/5">
                                    {LANGUAGES.map((lang) => (
                                        <li key={lang.code}>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleLanguageSelect(lang)
                                                }
                                                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-2.5 text-left text-sm transition-colors ${selected.code === lang.code
                                                    ? "bg-[#F8E3C4] font-semibold text-[#2B2B33]"
                                                    : "text-[#2B2B33]/80 hover:bg-[#F8E3C4]"
                                                    }`}
                                            >
                                                <span>{lang.label}</span>
                                                <span className="text-xs opacity-60">
                                                    {lang.code}
                                                </span>
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </div>

                    {/* ================= MOBILE MENU BUTTON ================= */}
                    <button
                        type="button"
                        onClick={() => setMobileMenu(true)}
                        aria-label="Open menu"
                        aria-expanded={mobileMenu}
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl bg-[#FCEDD9] text-[#212832] transition-all duration-200 hover:bg-[#F8E3C4] md:hidden"
                    >
                        <Menu size={25} strokeWidth={2} />
                    </button>
                </nav>
            </header>

            {/* ================= MOBILE BACKDROP ================= */}
            <div
                onClick={() => setMobileMenu(false)}
                className={`fixed inset-0 z-60 bg-black/40 backdrop-blur-[2px] transition-opacity duration-300 md:hidden ${mobileMenu
                    ? "pointer-events-auto opacity-100"
                    : "pointer-events-none opacity-0"
                    }`}
            />

            {/* ================= MOBILE SIDE MENU ================= */}
            <aside
                aria-hidden={!mobileMenu}
                className={`fixed right-0 top-0 z-70 flex h-dvh w-[85%] max-w-95 flex-col bg-white shadow-2xl transition-transform duration-300 ease-out md:hidden ${mobileMenu
                    ? "translate-x-0"
                    : "translate-x-full"
                    }`}
            >
                {/* Mobile Header */}
                <div className="flex h-20 items-center justify-between border-b border-[#EEEEEE] px-5">
                    <Image
                        className="h-auto w-28.75"
                        src={navbar_logo}
                        alt="Logo"
                    />

                    <button
                        type="button"
                        onClick={() => setMobileMenu(false)}
                        aria-label="Close menu"
                        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FCEDD9] text-[#212832] transition-colors hover:bg-[#F8E3C4]"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Mobile Content */}
                <div className="flex flex-1 flex-col overflow-y-auto px-5 py-7">
                    {/* Navigation Links */}
                    <div className="flex flex-col">
                        {navItems.map((item, index) => (
                            <a
                                key={item.name}
                                href={item.href}
                                onClick={handleNavClick}
                                className={`flex items-center justify-between py-4 text-[18px] font-medium text-[#212832] transition-colors hover:text-[#DF6951] ${index !== navItems.length - 1
                                    ? "border-b border-[#EEEEEE]"
                                    : ""
                                    }`}
                            >
                                <span>{item.name}</span>

                                <span className="text-xl text-[#999999]">
                                    →
                                </span>
                            </a>
                        ))}
                    </div>

                    {/* Mobile Actions */}
                    <div className="mt-8 flex flex-col gap-3">
                        <button
                            type="button"
                            onClick={() => {
                                setActive("login");
                                setMobileMenu(false);
                            }}
                            className={`w-full cursor-pointer rounded-md border px-5 py-3 text-[16px] font-medium transition-all ${active === "login"
                                ? "border-[#212832] text-[#212832]"
                                : "border-[#DDDDDD] text-[#212832] hover:border-[#212832]"
                                }`}
                        >
                            Login
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setActive("signup");
                                setMobileMenu(false);
                            }}
                            className="w-full cursor-pointer rounded-md border border-[#212832] bg-[#212832] px-5 py-3 text-[16px] font-medium text-white transition-all hover:bg-[#333A45]"
                        >
                            Sign up
                        </button>
                    </div>

                    {/* Mobile Language */}
                    <div className="mt-4">
                        <button
                            type="button"
                            onClick={() =>
                                setMobileLanguageOpen(
                                    (prev) => !prev
                                )
                            }
                            className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-[#FCEDD9] px-5 py-3.5 text-[16px] font-medium text-[#212832]"
                        >
                            <div className="flex items-center gap-3">
                                <span>Language</span>
                                <span className="rounded-md bg-white/60 px-2 py-1 text-xs">
                                    {selected.code}
                                </span>
                            </div>

                            <ChevronDown
                                size={18}
                                className={`transition-transform duration-200 ${mobileLanguageOpen
                                    ? "rotate-180"
                                    : ""
                                    }`}
                            />
                        </button>

                        {mobileLanguageOpen && (
                            <div className="mt-2 overflow-hidden rounded-xl border border-[#F0E3D3] bg-[#FFF9F2] p-1">
                                {LANGUAGES.map((lang) => (
                                    <button
                                        key={lang.code}
                                        type="button"
                                        onClick={() =>
                                            handleLanguageSelect(lang)
                                        }
                                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-4 py-3 text-left text-sm ${selected.code === lang.code
                                            ? "bg-[#FCEDD9] font-semibold"
                                            : "hover:bg-[#FCEDD9]"
                                            }`}
                                    >
                                        <span>{lang.label}</span>
                                        <span className="text-xs opacity-50">
                                            {lang.code}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Bottom */}
                <div className="border-t border-[#EEEEEE] px-5 py-5">
                    <p className="text-center text-sm text-[#999999]">
                        © {new Date().getFullYear()} All rights reserved.
                    </p>
                </div>
            </aside>
        </>
    );
};

export default Navbar;
