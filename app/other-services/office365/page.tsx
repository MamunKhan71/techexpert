'use client'
import { useState } from "react"
import OfficeCopilot from "../_components/office-copilot"
import OfficePlan from "../_components/office-plan"
import ServicesFaq from "../_components/services-faq"
import OthersServicesHero from "../_components/services-hero"
import WhyChooseUs from "../_components/why-choose-us"
import WhyUsMicrosoft from "../_components/why-us-for-ms365"

export default function MicrosoftOffice365() {
    const [activeTab, setActiveTab] = useState<"basic" | "standard" | "enterprise">("standard")
    const plans = {
        basic: {
            title: "Microsoft 365 Business Basic",
            subtitle: "Ideal for Small Businesses & Startups",
            description: "Perfect for businesses needing essential online services without the full desktop app suite.",
            features: [
                {
                    title: "Web and mobile versions of Office apps:",
                    description: "Access Word, Excel, PowerPoint, and OneNote via browser and mobile devices.",
                },
                {
                    title: "Professional Email:",
                    description: "Custom business email with a 50 GB mailbox per user, powered by Exchange.",
                },
                {
                    title: "Cloud Storage:",
                    description: "1 TB of OneDrive cloud storage per user for secure file storage and sharing.",
                },
                {
                    title: "Online Meetings & Chat:",
                    description: "Host and join online meetings and collaborate with Microsoft Teams.",
                },
                {
                    title: "Max Users:",
                    description: "Up to 300 users.",
                },
            ],
            whyFit:
                "Perfect for businesses needing essential online productivity tools, professional email, and robust collaboration without the need for desktop applications.",
        },
        standard: {
            title: "Microsoft 365 Business Standard",
            subtitle: "Ideal for Small Businesses & Startups",
            description: "Includes everything in Business Basic, plus the full desktop versions of Office applications.",
            features: [
                {
                    title: "Desktop versions of Office apps:",
                    description:
                        "Install Word, Excel, PowerPoint, Outlook, Publisher (PC only), and Access (PC only) on up to 5 PCs, 5 tablets, and 5 smartphones per user.",
                },
                {
                    title: "Advanced Online Features:",
                    description: "More robust features in web and mobile apps.",
                },
                {
                    title: "Additional Tools:",
                    description: "Includes SharePoint for advanced team sites and Microsoft Bookings for simplified scheduling.",
                },
                {
                    title: "Max Users:",
                    description: "Up to 300 users.",
                },
            ],
            whyFit:
                "Provides a comprehensive suite of online and desktop applications, enhancing productivity for teams that require full-featured software alongside cloud benefits.",
        },
        enterprise: {
            title: "Microsoft 365 Business Enterprise",
            subtitle: "Tailored for Large Organizations",
            description:
                "Designed for larger organizations requiring advanced security, compliance, and management capabilities, along with robust productivity tools.",
            features: [
                {
                    title: "Comprehensive Security:",
                    description:
                        "Advanced threat protection, identity & access management, information protection, and compliance tools.",
                },
                {
                    title: "Analytics & Business Intelligence:",
                    description: "Tools like Power BI (depending on the plan) for data analysis and insights.",
                },
                {
                    title: "Deployment & Device Management:",
                    description: "Centralized control over user accounts, devices, and applications across your organization.",
                },
                {
                    title: "Advanced Compliance:",
                    description: "E-discovery, litigation hold, and data governance features.",
                },
                {
                    title: "Unlimited Users:",
                    description: "Suitable for businesses with over 300 users.",
                },
            ],
            whyFit:
                "Ideal for businesses that require robust security, compliance, and device management capabilities to protect sensitive data and manage their IT infrastructure effectively.",
        },
    }

    return (
        <div className="min-h-screen ">
            <OthersServicesHero />
            <WhyChooseUs />
            <OfficePlan
                activeTab={activeTab}
                plans={plans}
                setActiveTab={setActiveTab}
            />
            <WhyUsMicrosoft />
            <OfficeCopilot />
            <ServicesFaq />
        </div>
    )
}
