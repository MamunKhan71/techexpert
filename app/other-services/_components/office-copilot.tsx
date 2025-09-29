import { Button } from '@/components/ui/button'

const OfficeCopilot = () => {
    return (
        <section className="py-20 px-4">
            <div className="container mx-auto">
                <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-2xl p-16 text-center">
                    <h2 className="text-4xl font-bold mb-6">Microsoft 365 Copilot – Your AI Productivity Add-On</h2>
                    <p className="text-xl mb-6 text-green-100 max-w-4xl mx-auto">
                        Looking to supercharge your team's efficiency? Microsoft 365 Copilot is a powerful AI assistant that works
                        seamlessly with your existing Microsoft 365 apps—Word, Excel, PowerPoint, Outlook, Teams, and
                        more—enhancing your Bangladesh office's productivity and creativity.
                    </p>
                    <p className="text-lg mb-8 text-green-100 max-w-4xl mx-auto">
                        This innovative add-on leverages advanced AI to draft content, summarize complex documents and meetings,
                        analyze data, and generate creative ideas, freeing up your team to focus on strategic tasks. TechExpert
                        helps you assess eligibility, deploy Copilot, and help your team to harness this transformative technology
                        for unprecedented productivity.
                    </p>
                    <Button size="lg" className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3">
                        Contact us today for Copilot Add-On
                    </Button>
                </div>
            </div>
        </section>
    )
}

export default OfficeCopilot