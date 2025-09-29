import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, DollarSign, Zap } from "lucide-react"

export function WhyChooseSection() {
    const benefits = [
        {
            icon: Shield,
            title: "Enhanced Security",
            description:
                "Google Workspace security platform is designed to detect threats that can affect cloud-based apps. This is trusted by businesses to enable higher security.",
        },
        {
            icon: Users,
            title: "Easy Collaboration",
            description:
                "Google Docs helps a team to collaborate anytime, anywhere. A team can revise, and manage a doc together in real-time.",
        },
        {
            icon: DollarSign,
            title: "Cost Effective",
            description:
                "As a Google Workspace reseller, we are able to offer competitive pricing and promotions that may not be available through Google directly.",
        },
        {
            icon: Zap,
            title: "Smart Features",
            description:
                "A predictive writing suggestion feature that enables Gmail to autocomplete email as a user composes. It auto-fills in commonly used sentences.",
        },
    ]

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 text-balance">
                        Why Choose Google Workspace for Your Business?
                    </h2>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto text-pretty">
                        Google Workspace goes beyond just applications like Word and Excel. It's an intelligent, cloud-powered
                        solution that helps your team collaborate effectively, stay secure, and work from anywhere. For businesses
                        in India, this means:
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {benefits.map((benefit, index) => (
                        <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                            <CardContent className="p-8 text-center">
                                <div className="w-16 h-16 bg-workspace-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <benefit.icon className="w-8 h-8 text-workspace-green" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
