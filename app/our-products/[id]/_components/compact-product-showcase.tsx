"use client"
import { ShoppingCart, Play, ArrowRight, Sparkles, Zap, Shield, Code, Database, Check } from "lucide-react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

type ProductDetailsProps = {
    title: string
    description: string
    features: string[]
    image: string
    screenshots: string[]
    video?: string
    techSpecs: {
        frontend: string[]
        backend: string[]
    }
    onContactSales?: () => void
}

const CompactProductShowcase = ({
    title,
    description,
    features,
    image,
    screenshots,
    video,
    techSpecs,
    onContactSales,
}: ProductDetailsProps) => {
    const [activeTab, setActiveTab] = useState<"features" | "gallery" | "specs">("features")

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    }

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: "easeOut" },
        },
    }


    return (
        <motion.div
            className="container mx-auto mt-8"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {/* Animated Background Elements */}


            <div className="relative z-10 py-12">
                {/* Header Section */}
                <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                    {/* Left: Product Info */}
                    <div className="space-y-6">
                        <motion.div
                            className="inline-flex items-center px-3 py-1 bg-gradient-to-r from-green-500/20 to-green-500/20 rounded-full text-sm font-medium text-green-700 border border-green-500/30"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Sparkles className="w-4 h-4 mr-2" />
                            Next-Gen Solution
                        </motion.div>

                        <div className="space-y-4">
                            <motion.h1
                                className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-green-700 via-green-800 to-green-100 bg-clip-text text-transparent leading-tight"
                                initial={{ opacity: 0, x: -50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                            >
                                {title}
                            </motion.h1>
                            <motion.p
                                className="text-gray-600 leading-relaxed"
                                initial={{ opacity: 0, x: -30 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8, delay: 0.5 }}
                            >
                                {description}
                            </motion.p>
                        </div>

                        <motion.div className="flex flex-col sm:flex-row gap-3" >
                            <motion.button
                                className="group bg-gradient-to-r from-green-600 to-green-800 text-white px-6 py-3 rounded-xl flex items-center justify-center font-medium shadow-lg"
                                onClick={onContactSales}
                                whileHover={{
                                    scale: 1.05,
                                    boxShadow: "0 20px 40px rgba(59, 130, 246, 0.3)",
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <ShoppingCart className="mr-2 h-4 w-4" />
                                Contact Sales
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </motion.button>
                            {video && (
                                <motion.button
                                    className="group bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-2xl flex items-center justify-center border border-white/20 font-medium"
                                    whileHover={{
                                        scale: 1.05,
                                        backgroundColor: "rgba(255, 255, 255, 0.15)",
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    <Play className="mr-2 h-4 w-4" />
                                    Demo
                                </motion.button>
                            )}
                        </motion.div>
                    </div>

                    {/* Right: Product Image */}
                    <motion.div
                        className="relative"
                        initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
                        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                    >
                        <div className="relative">
                            <motion.div
                                className="absolute -inset-4 bg-gradient-to-r from-green-600/30 to-green-600/30 rounded-3xl blur-2xl"
                                animate={{
                                    scale: [1, 1.05, 1],
                                    opacity: [0.3, 0.5, 0.3],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Number.POSITIVE_INFINITY,
                                    ease: "easeInOut",
                                }}
                            />
                            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-4 border border-white/20">
                                <div className="relative h-64 lg:h-80 rounded-2xl overflow-hidden">
                                    <Image
                                        src={image || "/placeholder.svg?height=320&width=480"}
                                        alt={title}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Tab Navigation */}
                <motion.div className="flex justify-center mb-6 mt-32">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-1 border border-white/20">
                        {(["features", "gallery", "specs"] as const).map((tab) => (
                            <motion.button
                                key={tab}
                                className={`px-6 py-2 rounded-xl font-medium transition-all capitalize ${activeTab === tab
                                    ? "bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg"
                                    : "text-gray-600 hover:text-green-600"
                                    }`}
                                onClick={() => setActiveTab(tab)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                {tab}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Tab Content */}
                <AnimatePresence mode="wait">
                    {activeTab === "features" && (
                        <motion.div
                            key="features"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full"
                        >
                            <div className="bg-white w-full col-span-full">
                                <div className="">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                        {features.map((feature, idx) => (
                                            <div
                                                key={idx}
                                                className={`group p-8 rounded-3xl transition-all duration-300 hover:-translate-y-2 ${idx === 0
                                                    ? "bg-gradient-to-br from-green-50 to-green-100 md:col-span-2"
                                                    : idx === 1
                                                        ? "bg-gradient-to-br from-green-50 to-green-100"
                                                        : idx === 2
                                                            ? "bg-gradient-to-br from-green-50 to-green-100 md:col-span-2 lg:col-span-1"
                                                            : "bg-gradient-to-br from-orange-50 to-orange-100"
                                                    }`}
                                            >
                                                <div
                                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${idx === 0
                                                        ? "bg-green-500"
                                                        : idx === 1
                                                            ? "bg-green-500"
                                                            : idx === 2
                                                                ? "bg-green-500"
                                                                : "bg-orange-500"
                                                        }`}
                                                >
                                                    {idx === 0 ? (
                                                        <Zap className="w-6 h-6 text-white" />
                                                    ) : idx === 1 ? (
                                                        <Shield className="w-6 h-6 text-white" />
                                                    ) : idx === 2 ? (
                                                        <Sparkles className="w-6 h-6 text-white" />
                                                    ) : (
                                                        <Check className="w-6 h-6 text-white" />
                                                    )}
                                                </div>
                                                <p className="text-gray-800 font-medium leading-relaxed">{feature}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === "gallery" && (
                        <motion.div
                            key="gallery"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-2 lg:grid-cols-4 gap-4 h-full"
                        >
                            <div className="col-span-full h-full w-full">
                                <div className="h-full">

                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 h-full">
                                        {screenshots.map((src, idx) => (
                                            <div
                                                key={idx}
                                                className={`group h-full relative overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500`}
                                            >
                                                <div className={`relative bg-white h-96 w-full`}>
                                                    <Image
                                                        src={src || "/placeholder.svg"}
                                                        alt={`Screenshot ${idx + 1}`}
                                                        fill
                                                        className="object-cover group-hover:scale-105 transition-transform duration-500 h-full"
                                                    />
                                                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === "specs" && (
                        <motion.div
                            key="specs"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            <CompactSpecCard
                                title="Frontend"
                                items={techSpecs.frontend}
                                icon={Code}
                                gradient="from-green-500/80 to-green-500/90"
                                iconColor="text-black"
                            />
                            <CompactSpecCard
                                title="Backend"
                                items={techSpecs.backend}
                                icon={Database}
                                gradient="from-green-600/80 to-green-600/90"
                                iconColor="text-black"
                            />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    )
}

const CompactSpecCard = ({
    title,
    items,
    icon: Icon,
    gradient,
    iconColor,
}: {
    title: string
    items: string[]
    icon: any
    gradient: string
    iconColor: string
}) => (
    <motion.div
        className={`p-6 rounded-2xl bg-gradient-to-br ${gradient} backdrop-blur-sm border border-white/10`}
        whileHover={{ scale: 1.02, y: -2 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
    >
        <div className="flex items-center mb-4">
            <div className={`w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center mr-3 ${iconColor}`}>
                <Icon className="w-4 h-4 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <div className="space-y-2">
            {items.map((item, idx) => (
                <motion.div
                    key={idx}
                    className="flex items-center text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                >
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400 mr-3" />
                    <span className="text-white">{item}</span>
                </motion.div>
            ))}
        </div>
    </motion.div>
)

export default CompactProductShowcase
