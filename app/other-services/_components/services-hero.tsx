import { Button } from '@/components/ui/button'

const OthersServicesHero = () => {
    return (
        <section className="bg-gradient-to-br from-green-600 to-green-700 text-white py-20 px-4">
            <div className="max-w-6xl mx-auto text-center">
                <div className="inline-block bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                    Microsoft 365 Solutions
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance">
                    Microsoft 365 in Bangladesh – Basic, Standard & Enterprise Plans
                </h1>
                <p className="text-xl md:text-2xl mb-8 text-green-100 max-w-4xl mx-auto text-balance">
                    TechExpert is Microsoft Cloud Partner offering Microsoft 365 solutions in Bangladesh including Business
                    Basic, Standard, and Enterprise (E3/E5) plans, with expert deployment, email migration, and AI-powered
                    collaboration tools.
                </p>
                <Button size="lg" className="bg-green-500 hover:bg-green-400 text-white px-8 py-3 text-lg">
                    Contact Us Now
                </Button>
            </div>
        </section>
    )
}

export default OthersServicesHero