"use client"
import { techPartners } from "@/data/tech-partners"
import { motion } from "framer-motion"
import Image from "next/image"

export default function TechnologicalPartners() {
    const firstHalf = techPartners.slice(0, 8)
    const secondHalf = techPartners.slice(8)

    return (
        <div className="container mx-auto px-4 relative z-10">
            <div className="mb-8 overflow-hidden">
                <motion.div
                    className="flex space-x-8"
                    initial={{ x: -100 }}
                    animate={{ x: -1500 }}
                    transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 30,
                        ease: "linear",
                    }}
                >
                    {[...firstHalf, ...firstHalf, ...firstHalf].map((partner, index) => (
                        <div
                            key={`${partner.name}-${index}`}
                            className="flex-shrink-0 w-48 h-24 bg-white rounded-xl shadow-lg shadow-green-100/50 flex items-center justify-center p-4 hover:shadow-xl hover:scale-105 transition-all duration-300"
                        >
                            <Image
                                src={partner.logo || "/placeholder.svg"}
                                alt={partner.name}
                                width={120}
                                height={60}
                                className="object-contain max-h-12"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
            <div className="overflow-hidden">
                <motion.div
                    className="flex space-x-8"
                    initial={{ x: -1500 }}
                    animate={{ x: -100 }}
                    transition={{
                        repeat: Number.POSITIVE_INFINITY,
                        duration: 30,
                        ease: "linear",
                    }}
                >
                    {/* Double the items to create a seamless loop */}
                    {[...secondHalf, ...secondHalf, ...secondHalf].map((partner, index) => (
                        <div
                            key={`${partner.name}-${index}`}
                            className="flex-shrink-0 w-48 h-24 bg-white rounded-xl shadow-lg shadow-green-100/50 flex items-center justify-center p-4 hover:shadow-xl hover:scale-105 transition-all duration-300"
                        >
                            <Image
                                src={partner.logo || "/placeholder.svg"}
                                alt={partner.name}
                                width={120}
                                height={60}
                                className="object-contain max-h-12"
                            />
                        </div>
                    ))}
                </motion.div>
            </div>
        </div>
    )
}
