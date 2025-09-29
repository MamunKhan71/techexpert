'use client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Users, Shield, Cloud, Zap, FileText, Video } from "lucide-react"
import Link from "next/link"

export default function OtherServices() {
    const services = [
        {
            id: "microsoft-365",
            title: "Microsoft Office 365",
            subtitle: "Complete productivity suite for modern businesses",
            description:
                "Microsoft 365 combines the familiar Office apps with cloud-based productivity services, advanced security, and collaboration tools. Perfect for businesses seeking integrated solutions with enterprise-grade security and compliance.",
            features: [
                "Word, Excel, PowerPoint, Outlook",
                "Teams for collaboration",
                "OneDrive cloud storage",
                "Advanced security & compliance",
                "Enterprise-grade email",
                "AI-powered productivity tools",
            ],
            pricing: "Starting from $6/user/month",
            badge: "Enterprise Ready",
            icon: <FileText className="h-8 w-8" />,
            color: "bg-green-500",
            lightColor: "bg-green-50",
            href: "/other-services/office365",
        },
        {
            id: "google-workspace",
            title: "Google Workspace",
            subtitle: "Cloud-first collaboration platform",
            description:
                "Google Workspace offers a comprehensive suite of cloud-based productivity and collaboration tools designed for modern teams. Built for real-time collaboration with powerful AI integration and seamless mobile experience.",
            features: [
                "Gmail, Docs, Sheets, Slides",
                "Google Meet video conferencing",
                "Google Drive cloud storage",
                "Real-time collaboration",
                "Mobile-first design",
                "AI-powered Smart features",
            ],
            pricing: "Starting from $6/user/month",
            badge: "Cloud Native",
            icon: <Cloud className="h-8 w-8" />,
            color: "bg-green-500",
            lightColor: "bg-green-50",
            href: "/other-services/gsuite",
        },
    ]

    return (
        <section>
            <div>
                {/* Header */}
                <section className="relative py-20 px-4 overflow-hidden">
                    <div className="absolute inset-0">
                        <img src="/hero-page.webp" alt="" className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-r from-green-900/60 to-green-900/60 brightness-50 backdrop-blur-0" />
                    </div>

                    <div className="relative max-w-7xl mx-auto text-center">
                        <Badge className="mb-4 bg-green-100 text-primary hover:bg-green-50">Our Services</Badge>
                        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-50 to-green-200 py-4 bg-clip-text text-transparent mb-6">
                            Choose Your Productivity
                            <br />
                            Platform
                        </h1>
                        <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
                            Compare our two flagship productivity solutions and find the perfect fit for your business needs. Both
                            platforms offer comprehensive tools for modern workplace collaboration.
                        </p>
                        <Button
                            size="lg"
                            className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                        >
                            Get Started Today
                        </Button>
                    </div>
                </section>

                {/* Services Grid */}
                <div className="container mx-auto space-y-12 mt-12 mb-24">
                    <div className="grid lg:grid-cols-2 gap-8 mb-12">
                        {services.map((service) => (
                            <Card key={service.id} className="relative overflow-hidden hover:shadow-lg transition-shadow duration-300">
                                <CardHeader className="pb-4">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className={`p-3 rounded-lg ${service.lightColor}`}>
                                            <div className={`${service.color} text-white p-2 rounded-md`}>{service.icon}</div>
                                        </div>
                                        <Badge variant="outline" className="text-xs">
                                            {service.badge}
                                        </Badge>
                                    </div>
                                    <CardTitle className="text-2xl font-bold text-gray-900">{service.title}</CardTitle>
                                    <CardDescription className="text-lg text-gray-600">{service.subtitle}</CardDescription>
                                </CardHeader>

                                <CardContent className="space-y-6">
                                    <p className="text-gray-700 leading-relaxed">{service.description}</p>

                                    {/* Key Features */}
                                    <div>
                                        <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                                            <Zap className="h-4 w-4 text-primary" />
                                            Key Features
                                        </h4>
                                        <div className="grid grid-cols-1 gap-2">
                                            {service.features.map((feature, index) => (
                                                <div key={index} className="flex items-center gap-2 text-sm text-gray-600">
                                                    <div className="h-1.5 w-1.5 bg-primary rounded-full flex-shrink-0" />
                                                    {feature}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Pricing */}
                                    <div className="flex items-center justify-between pt-4 border-t">
                                        <div>
                                            <p className="text-sm text-gray-500">Pricing</p>
                                            <p className="font-semibold text-gray-900">{service.pricing}</p>
                                        </div>
                                        <Button className={`${service.color} hover:opacity-90 text-white rounded-sm`} asChild>
                                            <Link href={service.href} className="flex items-center gap-2 ">
                                                Learn More
                                                <ArrowRight className="h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Comparison Section */}
                    <div className="bg-white rounded-xl p-12 shadow-sm border">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Quick Comparison</h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center border p-8 rounded-md">
                                <div className="bg-green-50 p-4 rounded-lg mb-4">
                                    <Users className="h-8 w-8 text-green-500 mx-auto" />
                                </div>
                                <h4 className="font-semibold text-gray-900 mb-2">Best For</h4>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <p>
                                        <strong>Microsoft 365:</strong> Enterprise organizations, Windows-centric environments
                                    </p>
                                    <p>
                                        <strong>Google Workspace:</strong> Startups, remote teams, mobile-first companies
                                    </p>
                                </div>
                            </div>

                            <div className="text-center border p-8 rounded-md">
                                <div className="bg-green-50 p-4 rounded-lg mb-4">
                                    <Shield className="h-8 w-8 text-green-500 mx-auto" />
                                </div>
                                <h4 className="font-semibold text-gray-900 mb-2">Security</h4>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <p>
                                        <strong>Microsoft 365:</strong> Advanced threat protection, compliance tools
                                    </p>
                                    <p>
                                        <strong>Google Workspace:</strong> Zero-trust security, AI-powered protection
                                    </p>
                                </div>
                            </div>

                            <div className="text-center border p-8 rounded-md">
                                <div className="bg-purple-50 p-4 rounded-lg mb-4">
                                    <Video className="h-8 w-8 text-green-500 mx-auto" />
                                </div>
                                <h4 className="font-semibold text-gray-900 mb-2">Collaboration</h4>
                                <div className="space-y-2 text-sm text-gray-600">
                                    <p>
                                        <strong>Microsoft 365:</strong> Teams integration, SharePoint collaboration
                                    </p>
                                    <p>
                                        <strong>Google Workspace:</strong> Real-time editing, seamless sharing
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
