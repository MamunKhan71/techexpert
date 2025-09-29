"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import { products } from "@/data/products-data"
import Pagination from "@/components/Pagination"
import { Search, Grid3X3, List } from "lucide-react"
import { Input } from "@/components/ui/input"
import EnhancedProductCard from "./product-card"

const tabs = [
    { id: "All", label: "All Products", count: 0 },
    { id: "AI/ML", label: "AI/ML", count: 0 },
    { id: "Beauty", label: "Beauty", count: 0 },
    { id: "Business", label: "Business", count: 0 },
    { id: "Ecommerce", label: "E-commerce", count: 0 },
    { id: "IOT", label: "IoT", count: 0 },
]

export default function ProductMainSection() {
    const [activeTab, setActiveTab] = useState("All")
    const [filteredProjects, setFilteredProjects] = useState(products)
    const [searchQuery, setSearchQuery] = useState("")
    const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
    const ITEMS_PER_PAGE = 9
    const TOTAL_ITEMS = filteredProjects?.length

    // Update tab counts
    const tabsWithCounts = tabs.map((tab) => ({
        ...tab,
        count: tab.id === "All" ? products.length : products.filter((p) => p.category === tab.id).length,
    }))

    useEffect(() => {
        let filtered = products

        // Filter by category
        if (activeTab !== "All") {
            filtered = products.filter((product) => product.category === activeTab)
        }

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(
                (product) =>
                    product.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    product.category?.toLowerCase().includes(searchQuery.toLowerCase()),
            )
        }

        setFilteredProjects(filtered)
        setCurrentPage(1) // Reset to first page when filters change
    }, [activeTab, searchQuery])

    const [currentPage, setCurrentPage] = useState(1)
    const totalPages = Math.ceil(TOTAL_ITEMS / ITEMS_PER_PAGE)

    const indexOfLastItem = currentPage * ITEMS_PER_PAGE
    const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE
    const currentItems = filteredProjects?.slice(indexOfFirstItem, indexOfLastItem)

    const handlePageChange = (pageNumber: number) => {
        setCurrentPage(pageNumber)
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return (
        <div className="min-h-screen mt-8">
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-white border-b border-gray-100 rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-r from-green-600/5 via-green-600/5 to-cyan-600/5" />
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
                    <div className="text-center space-y-6">
                        <div className="space-y-4">
                            <Badge
                                variant="secondary"
                                className="px-4 py-2 text-sm font-medium bg-green-50 text-green-700 border-green-200"
                            >
                                Discover Innovation
                            </Badge>
                            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
                                Explore Our
                                <span className="bg-gradient-to-r from-green-600 via-green-600 to-cyan-600 bg-clip-text text-transparent">
                                    {" "}
                                    Products
                                </span>
                            </h1>
                            <p className="max-w-2xl mx-auto text-xl text-gray-600 leading-relaxed">
                                Discover cutting-edge solutions across AI/ML, Beauty, Business, E-commerce, and IoT technologies.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-12">
                {/* Search and Filter Section */}
                <div className="mb-12 space-y-8">
                    {/* Category Tabs */}
                    <div className="flex flex-wrap justify-center gap-3 lg:gap-4">
                        {tabsWithCounts.map((tab) => (
                            <Button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                variant="ghost"
                                className={cn(
                                    "relative px-4 py-3 rounded-full font-medium transition-all duration-200 group",
                                    "hover:scale-105 hover:shadow-md",
                                    activeTab === tab.id
                                        ? "bg-gradient-to-r from-green-600 to-green-600 text-white shadow-lg shadow-green-500/25"
                                        : "bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50",
                                )}
                            >
                                <span className="flex items-center gap-2">
                                    {tab.label}
                                    <Badge
                                        variant="secondary"
                                        className={cn(
                                            "text-xs px-2 py-0.5",
                                            activeTab === tab.id ? "bg-white/20 text-white border-white/30" : "bg-gray-100 text-gray-600",
                                        )}
                                    >
                                        {tab.count}
                                    </Badge>
                                </span>
                                {activeTab === tab.id && (
                                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-green-600 to-green-600 opacity-20 animate-pulse" />
                                )}
                            </Button>
                        ))}
                    </div>

                    {/* View Controls and Results Count */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <p className="text-gray-600 font-medium">
                                {TOTAL_ITEMS} {TOTAL_ITEMS === 1 ? "product" : "products"} found
                            </p>
                            {searchQuery && (
                                <Badge variant="outline" className="text-sm">
                                    Searching: "{searchQuery}"
                                </Badge>
                            )}
                        </div>

                        <div className="flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setViewMode("grid")}
                                className={cn("p-2", viewMode === "grid" ? "bg-gray-100 text-gray-900" : "text-gray-500")}
                            >
                                <Grid3X3 className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => setViewMode("list")}
                                className={cn("p-2", viewMode === "list" ? "bg-gray-100 text-gray-900" : "text-gray-500")}
                            >
                                <List className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="mb-12">
                    {currentItems && currentItems.length > 0 ? (
                        <div
                            className={cn(
                                "grid gap-8 transition-all duration-300",
                                viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1 max-w-4xl mx-auto",
                            )}
                        >
                            {currentItems.map((project, index) => (
                                <div
                                    key={`project-${index}`}
                                    className="group transform transition-all duration-300 hover:scale-[1.02] hover:shadow-xl"
                                    style={{
                                        animationDelay: `${index * 100}ms`,
                                        animation: "fadeInUp 0.6s ease-out forwards",
                                    }}
                                >
                                    <EnhancedProductCard
                                        title={project.title || ""}
                                        imageUrl={project.image}
                                        category={project.category}
                                        isVisible={false}
                                        id={project.id}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-full flex items-center justify-center">
                                <Search className="w-10 h-10 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
                            <p className="text-gray-600 mb-6">
                                {searchQuery
                                    ? `No products match "${searchQuery}" in the ${activeTab} category.`
                                    : `No products available in the ${activeTab} category.`}
                            </p>
                            <Button
                                onClick={() => {
                                    setSearchQuery("")
                                    setActiveTab("All")
                                }}
                                variant="outline"
                                className="px-6 py-2"
                            >
                                Clear filters
                            </Button>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-center">
                        <div className="bg-white rounded-full">
                            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
            `}</style>
        </div>
    )
}
