"use client"

import CTASection from "@/components/cta-section"
import GradientText from "@/components/gradientTitle"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ServiceDetail } from "@/data/service-data-details"
import { motion } from "framer-motion"
import { Smartphone, ArrowRight, CheckCircle, Users, Award, TrendingUp, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
export const IconComponent = ({ iconName }: { iconName: string }) => {
    const LucideIcon = require("lucide-react")[iconName]
    return LucideIcon ? <LucideIcon className="h-8 w-8 text-white mb-4" /> : null
}
const OurServicesComponent = ({ serviceData, className }: { serviceData: ServiceDetail, className?: string }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-green-50 to-indigo-100">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-black via-green-900 to-green-950 py-24">
                <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
                <div className="container mx-auto px-4 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
                            <Badge className="mb-6 bg-green-500/10 text-green-300 border-green-500/20">
                                <Smartphone className="w-4 h-4 mr-2" />
                                Service Details
                            </Badge>
                            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">{serviceData.title}</h1>
                            <p className="text-xl text-slate-300 mb-8 leading-relaxed">{serviceData.subtitle}</p>
                            <p className="text-lg text-slate-400 mb-8">{serviceData.description}</p>
                            <Button className="bg-gradient-to-r from-green-600 to-green-600 hover:from-green-700 hover:to-green-700 text-white px-8 py-3 rounded-full">
                                Get Started Today
                                <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="relative"
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src={serviceData.image || "/placeholder.svg"}
                                    alt={serviceData.title}
                                    width={600}
                                    height={400}
                                    className="w-full h-auto"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <GradientText
                            colors={["#40ffaa", "#4079ff", "#40ffaa", "#4079ff", "#40ffaa"]}
                            animationSpeed={8}
                            showBorder={false}
                            className="text-4xl md:text-5xl !font-extrabold mb-6"
                        >
                            Key Features & Benefits
                        </GradientText>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            Discover what makes our mobile app development services stand out from the competition.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {serviceData.keyFeatures.map((feature, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="h-full border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                    <CardContent className="p-8">
                                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6">
                                            <CheckCircle className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-xl font-semibold text-slate-900 mb-4">{feature.title}</h3>
                                        <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Development Process */}
            <section className="py-24 bg-gradient-to-br from-slate-100 to-green-100">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{serviceData.process.title}</h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            A systematic approach to deliver exceptional software solutions
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
                        {serviceData.process.steps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <div className="relative mb-6">
                                    <div className="w-16 h-16 bg-gradient-to-br from-green-600 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
                                        <span className="text-2xl font-bold text-white">{step.number}</span>
                                    </div>
                                </div>
                                <h3 className="text-lg font-semibold text-slate-900 mb-3">{step.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technologies */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">{serviceData.technologies.title}</h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            We leverage cutting-edge technologies to build robust and scalable solutions
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {serviceData.technologies.categories.map((category, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="h-full border-0 shadow-lg bg-white/80 backdrop-blur-sm">
                                    <CardContent className="p-6">
                                        <h3 className="text-lg font-semibold text-slate-900 mb-4">{category.name}</h3>
                                        <ul className="space-y-2">
                                            {category.items.map((item, itemIndex) => (
                                                <li key={itemIndex} className="flex items-center gap-2 text-slate-600">
                                                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Specialized Services */}
            <section className="py-24 ">
                <div className="container mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Specialized Services</h2>
                        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                            Dive deeper into our specialized offerings tailored to your specific needs
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {serviceData.specializedServices.map((service, index) => {
                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                >
                                    <Link href={`/services/${service.slug}`}>
                                        <Card className="h-full border-0 shadow-lg bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group">
                                            <CardContent className="p-8 text-center">
                                                <h3 className="text-xl font-semibold text-slate-900 mb-4">{service.title}</h3>
                                                <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                                                <Button
                                                    variant="outline"
                                                    className="group-hover:bg-green-600 group-hover:text-white transition-colors"
                                                >
                                                    Learn More
                                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    </Link>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-8">Why Choose TechExpert?</h2>
                            <div className="space-y-4">
                                {serviceData.whyChooseUs.map((reason, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="flex items-center gap-4"
                                    >
                                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                                            <CheckCircle className="w-4 h-4 text-white" />
                                        </div>
                                        <p className="text-lg text-slate-700">{reason}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="grid grid-cols-2 gap-6"
                        >
                            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
                                <CardContent className="p-6 text-center">
                                    <Users className="w-8 h-8 mx-auto mb-4" />
                                    <div className="text-3xl font-bold mb-2">500+</div>
                                    <div className="text-green-100">Happy Clients</div>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
                                <CardContent className="p-6 text-center">
                                    <Award className="w-8 h-8 mx-auto mb-4" />
                                    <div className="text-3xl font-bold mb-2">50+</div>
                                    <div className="text-green-100">Awards Won</div>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
                                <CardContent className="p-6 text-center">
                                    <TrendingUp className="w-8 h-8 mx-auto mb-4" />
                                    <div className="text-3xl font-bold mb-2">98%</div>
                                    <div className="text-green-100">Success Rate</div>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white">
                                <CardContent className="p-6 text-center">
                                    <Star className="w-8 h-8 mx-auto mb-4" />
                                    <div className="text-3xl font-bold mb-2">4.9</div>
                                    <div className="text-orange-100">Client Rating</div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <CTASection />
        </div>
    )
}

export default OurServicesComponent