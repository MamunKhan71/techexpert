import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
    return (
        <section className="bg-green-600 py-20 lg:py-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-block bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
                    <span className="text-white text-sm font-medium">Google Workspace Solutions</span>
                </div>

                <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 text-balance">
                    Google Workspace in India -
                    <br />
                    Business, Standard & Enterprise Plans
                </h1>

                <p className="text-xl text-white/90 mb-8 max-w-4xl mx-auto text-pretty leading-relaxed">
                    Digisoft is a certified Google Workspace Premier Partner offering Google Workspace solutions in India
                    including Business Basic, Standard, and Enterprise plans, with expert deployment, email migration, and
                    AI-powered collaboration tools.
                </p>

                <Link href={`/contact`}>
                    <Button
                        size="lg"
                        className="bg-white text-workspace-green hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full"
                    >
                        Contact Us Now
                    </Button>
                </Link>
            </div>
        </section>
    )
}
