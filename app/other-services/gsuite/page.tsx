import React from 'react'
import { HeroSection } from './_components/hero-section'
import { WhyChooseSection } from './_components/why-choose'
import { WorkspaceApps } from './_components/workspace-app'
import { PricingSection } from './_components/pricing-section'
import { PartnerSection } from './_components/partner-section'
import ActionSection from './_components/action-section'

const GsuitePage = () => {
    return (
        <div>
            <HeroSection />
            <WhyChooseSection />
            <WorkspaceApps />
            <PricingSection />
            <PartnerSection />
            <ActionSection />
            <div className="bg-workspace-light rounded-2xl p-8 lg:p-12">
                <div className="max-w-4xl mx-auto text-center">
                    <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                        Ready to get started with Google Workspace?
                    </h3>
                    <p className="text-lg text-gray-600 mb-8">
                        Contact us today to learn more about how Digisoft can help you become a Google Workspace power user and
                        take your business to the next level.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <div className="text-lg font-semibold text-workspace-green">📞 +880 1886990302</div>
                        <div className="text-lg font-semibold text-workspace-green">✉️ hello@techexpert.com.bd</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GsuitePage