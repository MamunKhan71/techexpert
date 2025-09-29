import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"


const WhyUsMicrosoft = () => {
    return (
        <section className="py-20 px-4">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                    Why Choose TechExpert for Your Microsoft 365 Needs in Bangladesh?
                </h2>
                <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                    As a seasoned IT solutions provider with a strong presence in the Bangladesh market, TechExpert brings:
                </p>

                <div className="grid md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Services Offered in Bangladesh</h3>
                                <p className="text-gray-600">
                                    Understanding of Bangladesh's business environment and specific IT needs.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Certified Professionals</h3>
                                <p className="text-gray-600">
                                    Our team holds relevant Microsoft certifications, ensuring expert deployment and support.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Tailored Solutions</h3>
                                <p className="text-gray-600">
                                    We don't believe in one-size-fits-all. We analyze your business requirements to recommend and
                                    implement the perfect Microsoft 365 plan.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Seamless Migration & Implementation</h3>
                                <p className="text-gray-600">Minimize disruption with our efficient migration and setup processes.</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Dedicated Support</h3>
                                <p className="text-gray-600">
                                    Proactive and responsive support to keep your business running smoothly.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                                <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <h3 className="text-xl font-semibold mb-2">Focus on ROI</h3>
                                <p className="text-gray-600">
                                    We help you unlock the full potential of Microsoft 365 to achieve your business objectives and
                                    improve your bottom line.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-12">
                    <p className="text-lg text-gray-600 mb-6">
                        Whether you're a startup needing basic collaboration tools or a large enterprise seeking advanced security
                        and compliance, TechExpert is your go-to Microsoft 365 partner for your needs in Bangladesh.
                    </p>
                    <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3">
                        Contact Us Now
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default WhyUsMicrosoft