
"use client"

import { navigationData } from "@/data/navigation-data"
import { AnimatePresence, motion } from "framer-motion"
import {
    ChevronDown,
    ChevronRight,
    ExternalLink,
    Menu,
    X
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "./ui/button"

// Navigation data structure with icons and descriptions
export type NavItem = {
    label: string;
    href?: string;
    icon?: React.ReactNode;
    items?: NavItem[]; // for nested dropdowns
    // allow extra fields if you already have them:
    [key: string]: unknown;
};

// ---- Narrower helper: unknown -> NavItem[] (safe default to []) ----
function asNavItems(value: unknown): NavItem[] {
    return Array.isArray(value) ? (value as NavItem[]) : [];
}

// Group dropdown items by category
const groupItemsByCategory = (items: any[]) => {
    const grouped = items.reduce(
        (acc, item) => {
            const category = item.category || "Other"
            if (!acc[category]) {
                acc[category] = []
            }
            acc[category].push(item)
            return acc
        },
        {} as Record<string, any[]>,
    )

    return grouped
}

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10)
        }

        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const handleDropdownToggle = (itemName: string) => {
        setActiveDropdown(activeDropdown === itemName ? null : itemName)
    }

    const closeDropdown = () => {
        setActiveDropdown(null)
    }

    const closeMobileMenu = () => {
        setMobileMenuOpen(false)
        setActiveDropdown(null)
    }

    const solutionsItem = navigationData.mainNav.find((item) => item.hasDropdown)
    const groupedItems = solutionsItem ? groupItemsByCategory(solutionsItem.dropdownItems || []) : {}

    return (
        <header
            className={`sticky top-0 z-50 w-full backdrop-blur-lg transition-all duration-300 ${isScrolled ? "bg-background/95 shadow-lg border-b" : "bg-transparent"
                }`}
        >
            <div className="container flex h-16 items-center justify-between w-full">
                {/* Brand */}
                <div className="flex items-center">
                    <Link
                        href={navigationData.brand.href}
                        className="text-2xl font-bold text-foreground hover:text-primary transition-colors"
                    >
                        <Image src={'/techLogo.webp'} height={20} width={250} alt="techexpert logo" />
                    </Link>
                </div>

                {/* Desktop Navigation */}
                <nav className="hidden lg:flex items-center gap-1">
                    {navigationData.mainNav.map((item) => (
                        <div key={item.name} className="relative group">
                            {item.hasDropdown ? (
                                <div
                                    className="relative"
                                    onMouseEnter={() => setActiveDropdown(item.name)}
                                    onMouseLeave={closeDropdown}
                                >
                                    <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground rounded-md hover:bg-accent">
                                        {item.name}
                                        <ChevronDown className="size-4" />
                                    </button>

                                    <AnimatePresence>
                                        {activeDropdown === item.name && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                transition={{ duration: 0.2 }}
                                                className="absolute top-full left-0 mt-2 w-[600px] bg-background border rounded-xl shadow-2xl overflow-hidden"
                                            >
                                                <div className="p-6">
                                                    <div className="grid grid-cols-2 gap-6 max-h-[500px] overflow-y-auto">
                                                        {Object.entries(groupedItems).map(([category, items]) => (
                                                            <div key={category} className="space-y-3">
                                                                <h3 className="text-sm font-semibold text-green-500 uppercase tracking-wide border-b border-border pb-2">
                                                                    {category}
                                                                </h3>
                                                                <div className="space-y-1">

                                                                    {items.map((dropdownItem, index) => {
                                                                        const IconComponent = dropdownItem.icon
                                                                        return (
                                                                            <Link
                                                                                key={index}
                                                                                href={dropdownItem.href}
                                                                                target={dropdownItem.external ? "_blank" : undefined}
                                                                                rel={dropdownItem.external ? "noopener noreferrer" : undefined}
                                                                                className="group/item flex items-start gap-3 p-3 rounded-lg hover:bg-accent/50 transition-all duration-200 hover:shadow-sm"
                                                                                onClick={closeDropdown}
                                                                            >
                                                                                <div className="flex-shrink-0 mt-0.5">
                                                                                    <div className="p-2 rounded-lg bg-green-500/10 group-hover/item:bg-green-500/20 transition-colors">
                                                                                        <IconComponent className="size-4 text-green-500" />
                                                                                    </div>
                                                                                </div>
                                                                                <div className="flex-1 min-w-0">
                                                                                    <div className="flex items-center gap-1">
                                                                                        <h4 className="text-sm font-medium text-foreground group-hover/item:text-primary transition-colors">
                                                                                            {dropdownItem.name}
                                                                                        </h4>
                                                                                        {dropdownItem.external && (
                                                                                            <ExternalLink className="size-3 text-muted-foreground" />
                                                                                        )}
                                                                                    </div>
                                                                                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                                                                        {dropdownItem.description}
                                                                                    </p>
                                                                                </div>
                                                                            </Link>
                                                                        )
                                                                    })}
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    {/* Footer CTA in dropdown */}
                                                    <div className="mt-6 pt-4 border-t border-border">
                                                        <div className="flex items-center justify-between">
                                                            <div>
                                                                <h4 className="text-sm font-medium text-foreground">Need a custom solution?</h4>
                                                                <p className="text-xs text-muted-foreground">
                                                                    Get personalized cybersecurity recommendations
                                                                </p>
                                                            </div>
                                                            <Link href="/contact">
                                                                <Button size="sm" className="rounded-full bg-green-500">
                                                                    Contact Us
                                                                    <ChevronRight className="ml-1 size-3" />
                                                                </Button>
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground rounded-md hover:bg-accent"
                                >
                                    {item.name}
                                </Link>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Desktop CTA */}
                <div className="hidden lg:flex items-center">
                    <Link href={navigationData.cta.href}>
                        <Button className="rounded-full bg-green-500 hover:bg-green-800/90">
                            {navigationData.cta.name}
                            <ChevronRight className="ml-1 size-4" />
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center lg:hidden">
                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="relative">
                        <AnimatePresence mode="wait">
                            {mobileMenuOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <X className="size-5" />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="menu"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.2 }}
                                >
                                    <Menu className="size-5" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                        <span className="sr-only">Toggle menu</span>
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="lg:hidden bg-background/95 backdrop-blur-lg border-b"
                    >
                        <div className="container py-4">
                            <div className="flex flex-col gap-2">
                                {navigationData.mainNav.map((item) => (
                                    <div key={item.name}>
                                        {item.hasDropdown ? (
                                            <div>
                                                <button
                                                    onClick={() => handleDropdownToggle(item.name)}
                                                    className="flex items-center justify-between w-full py-3 text-sm font-medium text-left hover:text-primary transition-colors"
                                                >
                                                    {item.name}
                                                    <motion.div
                                                        animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                                                        transition={{ duration: 0.2 }}
                                                    >
                                                        <ChevronDown className="size-4" />
                                                    </motion.div>
                                                </button>

                                                <AnimatePresence>
                                                    {activeDropdown === item.name && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: "auto" }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            transition={{ duration: 0.2 }}
                                                            className="overflow-hidden"
                                                        >
                                                            <div className="pl-4 py-2 space-y-3 border-l-2 border-primary/20">
                                                                {Object.entries(groupedItems).map(([category, items]) => (
                                                                    <div key={category} className="space-y-2">
                                                                        <h4 className="text-xs font-semibold text-primary uppercase tracking-wide">
                                                                            {category}
                                                                        </h4>
                                                                        {items.map((dropdownItem, index) => {
                                                                            const IconComponent = dropdownItem.icon
                                                                            return (
                                                                                <Link
                                                                                    key={index}
                                                                                    href={dropdownItem.href}
                                                                                    target={dropdownItem.external ? "_blank" : undefined}
                                                                                    rel={dropdownItem.external ? "noopener noreferrer" : undefined}
                                                                                    className="flex items-center gap-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                                                                                    onClick={closeMobileMenu}
                                                                                >
                                                                                    <div className="p-1.5 rounded bg-primary/10">
                                                                                        <IconComponent className="size-3 text-primary" />
                                                                                    </div>
                                                                                    <div className="flex-1">
                                                                                        <div className="flex items-center gap-1">
                                                                                            <span>{dropdownItem.name}</span>
                                                                                            {dropdownItem.external && <ExternalLink className="size-3" />}
                                                                                        </div>
                                                                                    </div>
                                                                                </Link>
                                                                            )
                                                                        })}
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                        ) : (
                                            <Link
                                                href={item.href}
                                                className="block py-3 text-sm font-medium hover:text-primary transition-colors"
                                                onClick={closeMobileMenu}
                                            >
                                                {item.name}
                                            </Link>
                                        )}
                                    </div>
                                ))}

                                <div className="pt-4 mt-4 border-t">
                                    <Link href={navigationData.cta.href} onClick={closeMobileMenu}>
                                        <Button className="w-full rounded-full bg-primary hover:bg-primary/90">
                                            {navigationData.cta.name}
                                            <ChevronRight className="ml-1 size-4" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    )
}

export default Navbar
