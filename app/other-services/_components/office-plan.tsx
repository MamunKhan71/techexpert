import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

interface OfficePlanProps {
    activeTab: "basic" | "standard" | "enterprise"
    setActiveTab: (plan: "basic" | "standard" | "enterprise") => void
    plans: Record<
        "basic" | "standard" | "enterprise",
        {
            title: string
            subtitle: string
            description: string
            features: { title: string; description: string }[]
            whyFit: string
        }
    >
}

const OfficePlan = ({ activeTab, setActiveTab, plans }: OfficePlanProps) => {
    return (
        <section className="py-20 px-4 bg-gray-50">
            <div className="container mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        Exploring Microsoft 365 Plans: Basic, Standard, Enterprise & Beyond
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Understanding the right Microsoft 365 plan for your business can be complex. Here's a breakdown of the
                        popular options:
                    </p>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap justify-center gap-2 mb-12">
                    <button
                        onClick={() => setActiveTab("basic")}
                        className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === "basic"
                                ? "bg-green-600 text-white shadow-lg"
                                : "bg-white text-gray-700 hover:bg-green-50 border border-gray-200"
                            }`}
                    >
                        Microsoft 365 Business Basic
                    </button>
                    <button
                        onClick={() => setActiveTab("standard")}
                        className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === "standard"
                                ? "bg-green-600 text-white shadow-lg"
                                : "bg-white text-gray-700 hover:bg-green-50 border border-gray-200"
                            }`}
                    >
                        Microsoft 365 Business Standard
                    </button>
                    <button
                        onClick={() => setActiveTab("enterprise")}
                        className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === "enterprise"
                                ? "bg-green-600 text-white shadow-lg"
                                : "bg-white text-gray-700 hover:bg-green-50 border border-gray-200"
                            }`}
                    >
                        Microsoft 365 Business Enterprise
                    </button>
                </div>

                {/* Active Plan Card */}
                <Card className="border-0 shadow-lg mb-12">
                    <CardHeader className="bg-green-50">
                        <CardTitle className="text-3xl text-green-700">
                            {plans[activeTab].subtitle}
                        </CardTitle>
                        <CardDescription className="text-lg text-gray-700">
                            {plans[activeTab].description}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="p-8">
                        <div className="grid md:grid-cols-2 gap-8">
                            {plans[activeTab].features.map((feature, index) => (
                                <div key={index} className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                                    <div>
                                        <h4 className="font-semibold text-lg mb-1">{feature.title}</h4>
                                        <p className="text-gray-600">{feature.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8 p-6 bg-green-50 rounded-lg">
                            <h4 className="font-semibold text-lg mb-2 text-green-800">Why it's a fit:</h4>
                            <p className="text-green-700">{plans[activeTab].whyFit}</p>
                        </div>

                        <div className="mt-6">
                            <Button className="bg-green-600 hover:bg-green-700 text-white">
                                Contact Us Now
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </section>
    )
}

export default OfficePlan
