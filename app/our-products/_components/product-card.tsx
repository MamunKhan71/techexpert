"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Eye, ExternalLink, Heart } from "lucide-react"
import Image from "next/image"
import { useState } from "react"
import Link from "next/link"

interface ProductCardProps {
    title: string
    imageUrl: string
    category: string
    isVisible: boolean
    id: string
}

export default function EnhancedProductCard({ title, imageUrl, category, isVisible, id }: ProductCardProps) {
    const [isLiked, setIsLiked] = useState(false)
    const [imageLoaded, setImageLoaded] = useState(false)

    const getCategoryColor = (category: string) => {
        const colors = {
            "AI/ML": "bg-gradient-to-r from-green-500 to-pink-500",
            Beauty: "bg-gradient-to-r from-pink-500 to-rose-500",
            Business: "bg-gradient-to-r from-green-500 to-cyan-500",
            Ecommerce: "bg-gradient-to-r from-green-500 to-emerald-500",
            IOT: "bg-gradient-to-r from-orange-500 to-red-500",
        }
        return colors[category as keyof typeof colors] || "bg-gradient-to-r from-gray-500 to-slate-500"
    }

    return (
        <Card className="group relative overflow-hidden border-0 shadow-lg hover:shadow-none hover:rounded-2xl transition-all duration-500 bg-white rounded-2xl">
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
                <Image
                    src={imageUrl || "/placeholder.svg?height=300&width=400"}
                    alt={title}
                    fill
                    className={`object-cover transition-all duration-700 group-hover:scale-110 ${imageLoaded ? "opacity-100" : "opacity-0"
                        }`}
                    onLoad={() => setImageLoaded(true)}
                />

                {/* Loading skeleton */}
                {!imageLoaded && (
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 animate-pulse" />
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                    <Badge
                        className={`${getCategoryColor(category)} text-white border-0 px-3 py-1 text-xs font-semibold shadow-lg`}
                    >
                        {category}
                    </Badge>
                </div>

                {/* Action Buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                    <Button
                        size="sm"
                        variant="secondary"
                        className="w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg backdrop-blur-sm"
                        onClick={() => setIsLiked(!isLiked)}
                    >
                        <Heart className={`w-4 h-4 ${isLiked ? "fill-red-500 text-red-500" : "text-gray-600"}`} />
                    </Button>
                    <Button
                        size="sm"
                        variant="secondary"
                        className="w-10 h-10 rounded-full bg-white/90 hover:bg-white shadow-lg backdrop-blur-sm"
                    >
                        <ExternalLink className="w-4 h-4 text-gray-600" />
                    </Button>
                </div>

                {/* View Button */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <Link className="w-full h-full" href={`/our-products/${id}`}>
                        <Button
                            size="sm"
                            className="bg-white text-gray-900 hover:bg-gray-100 shadow-lg backdrop-blur-sm rounded-full px-6"
                        >
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                        </Button>
                    </Link>

                </div>
            </div>

            {/* Content */}
            <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                    <h3 className="font-bold text-lg text-gray-900 line-clamp-2 group-hover:text-green-600 transition-colors duration-200">
                        {title}
                    </h3>
                    <p className="text-sm text-gray-600">Innovative solution in {category.toLowerCase()} technology</p>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {Math.floor(Math.random() * 1000) + 100}
                        </span>
                        <span className="flex items-center gap-1">
                            <Heart className="w-4 h-4" />
                            {Math.floor(Math.random() * 50) + 10}
                        </span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                        Featured
                    </Badge>
                </div>
            </CardContent>

            {/* Hover Effect Border */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-500 via-green-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
        </Card>
    )
}
