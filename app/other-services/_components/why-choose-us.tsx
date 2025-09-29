import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Globe, Lightbulb, Shield, Target, Users } from "lucide-react"

const WhyChooseUs = () => {
    return (
        <section className="py-20 px-4">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-6">
                    Why Choose Microsoft 365 for Your Bangladesh Business?
                </h2>
                <p className="text-xl text-gray-600 text-center mb-16 max-w-4xl mx-auto">
                    Microsoft 365 goes beyond just applications like Word and Excel. It's an intelligent, cloud-powered solution
                    that helps your team collaborate effectively, stay secure, and work from anywhere. For businesses in
                    Bangladesh, this means:
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
                    <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                        <CardHeader>
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Users className="w-8 h-8 text-green-600" />
                            </div>
                            <CardTitle className="text-lg">Enhanced Collaboration</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 text-sm">
                                Connect your teams with tools like Microsoft Teams for seamless communication and file sharing.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                        <CardHeader>
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Globe className="w-8 h-8 text-green-600" />
                            </div>
                            <CardTitle className="text-lg">Flexible Accessibility</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 text-sm">
                                Work securely from any device, anywhere, ideal for hybrid work models common in Bangladesh's diverse
                                industries.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                        <CardHeader>
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-8 h-8 text-green-600" />
                            </div>
                            <CardTitle className="text-lg">Robust Security</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 text-sm">
                                Protect your data and digital assets with built-in security features, guarding against modern threats.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                        <CardHeader>
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Target className="w-8 h-8 text-green-600" />
                            </div>
                            <CardTitle className="text-lg">Scalability</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 text-sm">
                                Easily scale your services up or down as your business grows or changes.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                        <CardHeader>
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Lightbulb className="w-8 h-8 text-green-600" />
                            </div>
                            <CardTitle className="text-lg">Innovation with AI</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-gray-600 text-sm">
                                Microsoft 365 constantly integrates cutting-edge AI capabilities to enhance productivity and provide
                                deeper insights.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}

export default WhyChooseUs