import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, DollarSign, Zap } from "lucide-react"

export function PartnerSection() {
    const benefits = [
        {
            icon: Award,
            title: "Experience",
            description:
                "We are a certified Google Workspace Premier partner and have been providing businesses with the tools they need to succeed for over 30 years.",
        },
        {
            icon: Users,
            title: "Expertise",
            description:
                "Our team of certified Google Workspace experts has years of experience working with businesses of all sizes and industries.",
        },
        {
            icon: DollarSign,
            title: "Cost Savings",
            description:
                "As a Google Workspace reseller, we are able to offer competitive pricing and promotions that may not be available through Google directly.",
        },
        {
            icon: Zap,
            title: "Seamless Integration",
            description:
                "We can help you seamlessly integrate your Google Workspace account with other business applications you may be using.",
        },
    ]

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 text-balance">
                        Why Choose Digisoft as your Google Workspace Premier Partner?
                    </h2>
                    <p className="text-xl text-gray-600 max-w-4xl mx-auto text-pretty">
                        At Digisoft, we're committed to delivering high-quality, personalized service to each and every one of our
                        clients. Whether you're a small business just getting started with Google Workspace, or a large enterprise
                        looking to optimize your workflows and processes, we have the knowledge and experience to help you succeed.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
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
