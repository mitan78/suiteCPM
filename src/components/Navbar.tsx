"use client";
import {
    Navbar,
    NavBody,
    NavItems,
    MobileNav,
    NavbarLogo,
    NavbarButton,
    MobileNavHeader,
    MobileNavToggle,
    MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNavbar } from "@/redux/nav/navThunks";
import { selectNavLinks, selectNavButtons } from "@/redux/nav/navSelectors";
import { ThemeToggle } from "./ThemeToggle";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useLenis } from 'lenis/react';

export function NavbarDemo() {

    const pathname = usePathname();
    const lenis = useLenis();

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchNavbar() as any);
    }, [dispatch]);

    const navLinks = useSelector(selectNavLinks);
    const navButtons = useSelector(selectNavButtons);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleItemClick = () => {
        if (lenis) {
            lenis.scrollTo(0, { duration: 1.2 });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (

        <Navbar>
            {/* Desktop Navigation */}
            <NavBody>
                <NavbarLogo />
                <NavItems
                    items={navLinks}
                    onItemClick={handleItemClick}
                />
                <div className="flex items-center gap-4">
                    <ThemeToggle />
                    {navButtons.map((btn: any, idx: number) => (
                        <NavbarButton key={`btn-desktop-${idx}`} variant="primary" as={Link} href={btn.link}>
                            {btn.name}
                        </NavbarButton>
                    ))}
                </div>
            </NavBody>

            {/* Mobile Navigation */}
            <MobileNav>
                <MobileNavHeader>
                    <NavbarLogo />
                    <MobileNavToggle
                        isOpen={isMobileMenuOpen}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    />
                </MobileNavHeader>

                <MobileNavMenu
                    isOpen={isMobileMenuOpen}
                    onClose={() => setIsMobileMenuOpen(false)}
                >
                    {navLinks.map((item: { name: string, link: string }, idx: number) => {
                        const isActive = pathname === item.link;
                        return (
                            <Link
                                key={`mobile-link-${idx}`}
                                href={item.link}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className={`relative transition-colors ${isActive ? "text-black dark:text-white font-semibold" : "text-neutral-600 dark:text-neutral-300"}`}
                            >
                                <span className="block">{item.name}</span>
                            </Link>
                        )
                    })}
                    <div className="flex w-full flex-col gap-4">
                        <div className="flex justify-center">
                            <ThemeToggle />
                        </div>
                        {navButtons.map((btn: any, idx: number) => (
                            <NavbarButton
                                key={`btn-mobile-${idx}`}
                                as={Link}
                                href={btn.link}
                                variant="primary"
                                className="w-full"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {btn.name}
                            </NavbarButton>
                        ))}
                    </div>
                </MobileNavMenu>
            </MobileNav>
        </Navbar>

    );
}