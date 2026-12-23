
"use client";

import { authClient } from "@/lib/auth-client";
import { Avatar, Button } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const { data: session, isPending } = authClient.useSession();
    const user = session?.user;

    const handleLogOut = async () => {
        await authClient.signOut();
        setMenuOpen(false);
    };

    const linkClass = `transition-colors duration-200 hover:text-[#C41E3A] ${
        scrolled ? "text-black" : "text-white"
    }`;

    const navLinks = [
        { href: "/", label: "Home" },
        { href: "/explore-cars", label: "Explore Cars" },
        { href: "/add-car", label: "Add Car" },
        { href: "/my-bookings", label: "My Bookings" },
    ];

    return (
        <div
            className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
                scrolled
                    ? "bg-white shadow-md"
                    : "bg-transparent"
            }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between min-h-[75px]">

                {/* Logo */}
                <Link href="/" className="shrink-0">
                    <Image
                        src={
                            scrolled
                                ? "/assets/DriveFleet-logo.png"
                                : "/assets/DriveFleetW.png"
                        }
                        height={200}
                        width={200}
                        alt="DriveFleet logo"
                        priority
                        className="w-[145px] sm:w-[165px] md:w-[180px] h-auto"
                    />
                </Link>

                {/* Desktop Navigation */}
                <ul className={`hidden lg:flex gap-6 xl:gap-10 items-center font-regular ${linkClass}`}>
                    {navLinks.map((item) => (
                        <li key={item.href}>
                            <Link href={item.href} className={linkClass}>
                                {item.label}
                            </Link>
                        </li>
                    ))}

                    {!isPending && (
                        user ? (
                            <>
                                <li>
                                    <button
                                        onClick={handleLogOut}
                                        className={linkClass}
                                    >
                                        Logout
                                    </button>
                                </li>
                                <li>
                                    <Avatar className="w-8 h-8 text-black font-semibold" showFallback>
                                        {user?.image ? (
                                            <Avatar.Image
                                                referrerPolicy="no-referrer"
                                                alt={user?.name || "User"}
                                                src={user.image}
                                            />
                                        ) : null}
                                        <Avatar.Fallback>
                                            {user?.name
                                                ? user.name.charAt(0).toUpperCase()
                                                : "U"}
                                        </Avatar.Fallback>
                                    </Avatar>
                                </li>
                            </>
                        ) : (
                            <>
                                <li>
                                    <Link href="/login" className={linkClass}>
                                        Login
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/register" className={linkClass}>
                                        Register
                                    </Link>
                                </li>
                            </>
                        )
                    )}
                </ul>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`lg:hidden p-2 rounded-md ${scrolled ? "text-black" : "text-white"}`}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                >
                    {menuOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {menuOpen && (
                <div className="lg:hidden bg-white shadow-lg border-t border-gray-100">
                    <ul className="flex flex-col gap-1 px-6 py-4 text-black">
                        {navLinks.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="block py-3 hover:text-[#C41E3A] transition-colors"
                                >
                                    {item.label}
                                </Link>
                            </li>
                        ))}

                        {!isPending && (
                            user ? (
                                <>
                                    <li>
                                        <button
                                            onClick={handleLogOut}
                                            className="py-3 hover:text-[#C41E3A]"
                                        >
                                            Logout
                                        </button>
                                    </li>
                                    <li className="py-2">
                                        <Avatar className="w-8 h-8 text-black font-semibold" showFallback>
                                            {user?.image ? (
                                                <Avatar.Image
                                                    referrerPolicy="no-referrer"
                                                    alt={user?.name || "User"}
                                                    src={user.image}
                                                />
                                            ) : null}
                                            <Avatar.Fallback>
                                                {user?.name
                                                    ? user.name.charAt(0).toUpperCase()
                                                    : "U"}
                                            </Avatar.Fallback>
                                        </Avatar>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link
                                            href="/login"
                                            onClick={() => setMenuOpen(false)}
                                            className="block py-3 hover:text-[#C41E3A]"
                                        >
                                            Login
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/register"
                                            onClick={() => setMenuOpen(false)}
                                            className="block py-3 hover:text-[#C41E3A]"
                                        >
                                            Register
                                        </Link>
                                    </li>
                                </>
                            )
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Navbar;
// DriveFleet responsive update
