import { Card, CardContent } from "@/components/ui/card"
import {
    Mail,
    Video,
    MessageCircle,
    Calendar,
    HardDrive,
    FileText,
    Presentation,
    FileSpreadsheet,
    FormInput,
    Globe,
    Sticker as Sticky,
    Code,
    Search,
    Settings,
    Shield,
} from "lucide-react"

export function WorkspaceApps() {
    const apps = [
        {
            icon: Mail,
            name: "Gmail",
            description:
                "Secure business email, and so much more. The latest Gmail makes it easier to stay on top of the work that matters.",
        },
        {
            icon: Video,
            name: "Meet",
            description:
                "Secure video meetings for teams and businesses. Help your team stay securely connected with enterprise-grade video conferencing.",
        },
        {
            icon: MessageCircle,
            name: "Chat",
            description:
                "Simplify 1:1 messaging and group collaboration. From direct messages to group conversations, Google Chat helps teams collaborate fluidly.",
        },
        {
            icon: Calendar,
            name: "Calendar",
            description:
                "Make the most of every day. Spend less time planning and more time doing with a shareable calendar that works across Google Workspace.",
        },
        {
            icon: HardDrive,
            name: "Drive",
            description:
                "Store, access, and share your files in one secure place. Store any and every file. Access files anytime, anywhere from your desktop and mobile devices.",
        },
        {
            icon: FileText,
            name: "Docs",
            description:
                "Word processing for teams. Create and edit text documents right in your browser—no dedicated software required.",
        },
        {
            icon: FileSpreadsheet,
            name: "Sheets",
            description:
                "Collaborative, smart, secure spreadsheets for fast-moving organizations. AI features mean you can tap into the right insights.",
        },
        {
            icon: Presentation,
            name: "Slides",
            description:
                "Beautiful presentations created together. Create and edit polished presentations in your browser—no software required.",
        },
        {
            icon: FormInput,
            name: "Forms",
            description:
                "Easy to create surveys and forms for everyone. Create custom forms for surveys and questionnaires at no extra cost.",
        },
        {
            icon: Globe,
            name: "Sites",
            description:
                "Effortlessly create impactful team sites. Collaboratively create engaging, high-quality sites for your team, project or event.",
        },
        {
            icon: Sticky,
            name: "Keep",
            description:
                "Capture what's important and get more done. Keep organized. Capture inspiration and to-dos effortlessly.",
        },
        {
            icon: Code,
            name: "Apps Script",
            description:
                "Optimize how you work. Apps Script is the only low-code platform that makes it quick and easy to build business solutions.",
        },
        {
            icon: Search,
            name: "Cloud Search",
            description:
                "The information you need, right when you need it. Use the power of Google to search across your company's content.",
        },
        {
            icon: Settings,
            name: "Admin",
            description:
                "Manage Google Workspace for your organization. Easily add users, manage devices, and configure security and settings.",
        },
        {
            icon: Shield,
            name: "Vault",
            description:
                "Data retention and eDiscovery for Google Workspace. Keep track of what matters. Retain, search, and export your organization's data.",
        },
    ]

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-6 text-balance">
                        Google Workspace Essentials to fit your business
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto text-pretty">
                        We are an authorized Google Workspace Reseller/partner - Get Gmail, Docs, Drive, and Calendar for business.
                        All you need to do your best work, together in one package that works seamlessly on all devices.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {apps.map((app, index) => (
                        <Card
                            key={index}
                            className="border border-gray-200 hover:border-workspace-green/50 hover:shadow-lg transition-all"
                        >
                            <CardContent className="p-6">
                                <div className="flex items-start space-x-4">
                                    <div className="w-12 h-12 bg-workspace-green/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <app.icon className="w-6 h-6 text-workspace-green" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{app.name}</h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">{app.description}</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    )
}
