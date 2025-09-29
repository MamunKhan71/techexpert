import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function PricingSection() {
    const plans = [
        {
            name: "Business Starter",
            storage: "30 GB pooled storage per user",
            features: [
                "Custom and secure business email",
                "Gemini AI assistant in Gmail",
                "Chat with AI in the Gemini app",
                "100-participant video meetings",
                "Security and management controls",
                "Standard support",
            ],
        },
        {
            name: "Business Standard",
            storage: "2 TB pooled storage per user",
            popular: true,
            features: [
                "Custom and secure business email",
                "Gemini AI assistant in Gmail, Docs, Meet and more",
                "Chat with AI in the Gemini app and create your team of AI experts",
                "AI research assistant (NotebookLM Plus)",
                "150 participant video meetings plus recording, noise cancellation",
                "eSignature with Docs and PDFs",
                "Appointment booking pages",
                "Collaborative video creator and editor",
                "Email layouts and mail merge",
                "Security and management controls",
                "Standard support",
            ],
        },
        {
            name: "Business Plus",
            storage: "5 TB pooled storage per user",
            features: [
                "Secure custom business email, eDiscovery, retention",
                "Gemini AI assistant in Gmail, Docs, Meet and more",
                "Chat with AI in the Gemini app and create your team of AI experts",
                "AI research assistant (NotebookLM Plus)",
                "500 participant video meetings plus recording, attendance tracking",
                "eSignature with Docs and PDFs",
                "Appointment booking pages",
                "Collaborative video creator and editor",
                "Email layouts and mail merge",
                "Enhanced security and management controls, including Vault",
                "Standard support",
            ],
        },
        {
            name: "Enterprise",
            storage: "5 TB pooled storage per user",
            features: [
                "Secure custom business email, eDiscovery, retention",
                "Gemini AI assistant in Gmail, Docs, Meet and more",
                "Chat with AI in the Gemini app and create your team of AI experts",
                "AI research assistant (NotebookLM Plus)",
                "1,000-participant video meetings, plus recording, attendance tracking",
                "eSignature with Docs and PDFs",
                "Appointment booking pages",
                "Collaborative video creator and editor",
                "Email layouts and mail merge",
                "Advanced security, management and compliance controls",
                "Enhanced Support",
            ],
        },
    ]

    return (
        <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 text-balance">
                        Google Workspace Pricing and Plans - Choose what fits your business
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty">
                        We have a variety of plans that are designed to meet your unique business needs. To learn more about the
                        various options, find a plan that fits your business needs.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-8">
                    {plans.map((plan, index) => (
                        <Card
                            key={index}
                            className={`relative ${plan.popular ? "border-workspace-green shadow-xl scale-105" : "border-gray-200"}`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                                    <span className="bg-workspace-green text-white px-4 py-2 rounded-full text-sm font-medium">
                                        MOST POPULAR
                                    </span>
                                </div>
                            )}
                            <CardHeader className="text-center pb-4">
                                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                                <p className="text-sm text-gray-600 mt-2">{plan.storage}</p>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <ul className="space-y-3">
                                    {plan.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-start space-x-3">
                                            <Check className="w-5 h-5 text-workspace-green flex-shrink-0 mt-0.5" />
                                            <span className="text-sm text-gray-600">{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button
                                    className={`w-full mt-6 ${plan.popular ? "bg-green-500 hover:bg-green-600" : "bg-gray-900 hover:bg-gray-800"} text-white`}
                                >
                                    Get Started
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
