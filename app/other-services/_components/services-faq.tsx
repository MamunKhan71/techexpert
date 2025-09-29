import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
const ServicesFaq = () => {
    return (
        <section className="py-20 px-4 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">Microsoft 365 FAQs</h2>

                <Accordion type="single" collapsible className="space-y-4">
                    <AccordionItem value="item-1" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">
                                What is Microsoft 365 and how is it different from Office 365?
                            </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                Microsoft 365 is a cloud-based subscription service that includes the full suite of Office apps (Word,
                                Excel, PowerPoint, etc.), along with cloud services like OneDrive, Exchange, Teams, and advanced
                                security features. It's the updated version of Office 365 with more features for productivity and
                                collaboration.
                            </p>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-2" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">
                                Which Microsoft 365 plan is best for small businesses in Bangladesh?
                            </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                For small businesses, Microsoft 365 Business Basic or Business Standard is ideal. Business Basic
                                offers email and online tools, while Business Standard adds desktop Office apps and more collaboration
                                tools like SharePoint. TechExpert can help you choose the right plan based on your needs.
                            </p>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-3" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">
                                What is the difference between Microsoft 365 Business Standard and Enterprise plans?
                            </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                Business Standard is suited for small and medium teams, offering Office apps, cloud storage, and
                                collaboration tools. Enterprise plans (like E3 and E5) are designed for large organizations and offer
                                advanced security, compliance, and analytics features like Microsoft Purview, Power BI, and Defender
                                for Office 365.
                            </p>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-4" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">How much does Microsoft 365 cost in Bangladesh?</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                Microsoft 365 Business Basic starts around ৳3,500/user/month, Business Standard at ৳18,500/user/month,
                                and Enterprise plans vary based on features. TechExpert offers competitive pricing and volume
                                discounts in Bangladesh. Contact us for a customized quote.
                            </p>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-5" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">
                                Can I migrate from G Suite or old email systems to Microsoft 365?
                            </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                Yes, TechExpert offers full migration services from G Suite (Google Workspace), legacy emails, or
                                other platforms to Microsoft 365 with minimal downtime and complete data security.
                            </p>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-6" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">Is Microsoft 365 secure for businesses?</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                Absolutely. Microsoft 365 uses enterprise-grade security, including multi-factor authentication, data
                                encryption, and advanced threat protection. Enterprise plans also include compliance tools and data
                                loss prevention (DLP) features.
                            </p>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-7" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">
                                Does TechExpert provide support for Microsoft 365 users in Bangladesh?
                            </span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                Yes, TechExpert provides on-call and remote support for Microsoft 365 users in Bangladesh. Our
                                Microsoft-certified team assists with deployment, training, administration, and ongoing IT support.
                            </p>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-8" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">What's included in Microsoft 365 Enterprise E3 and E5?</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <div className="text-gray-600 space-y-2">
                                <p>
                                    • <strong>E3</strong> includes all Office apps, email, OneDrive, SharePoint, Teams, and advanced
                                    compliance tools.
                                </p>
                                <p>
                                    • <strong>E5</strong> adds advanced threat protection, Microsoft Defender, Power BI Pro, and voice
                                    capabilities.
                                </p>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-9" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">Can I upgrade my Microsoft 365 plan later?</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                Yes, Microsoft 365 plans are scalable. You can easily upgrade from Basic to Standard or from Business
                                to Enterprise without losing data or productivity.
                            </p>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem value="item-10" className="bg-white rounded-lg border-0 shadow-sm">
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline">
                            <span className="text-lg font-semibold">Where can I buy Microsoft 365 in Bangladesh?</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                            <p className="text-gray-600">
                                You can buy Microsoft 365 plans through TechExpert, an authorized Microsoft Partner offering
                                best-in-class pricing, support, and deployment services in Bangladesh.
                            </p>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </section>
    )
}

export default ServicesFaq