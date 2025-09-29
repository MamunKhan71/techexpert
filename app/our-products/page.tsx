import CTASection from '@/components/cta-section'
import ProductMainSection from './_components/main-product'

  
const OurProducts = () => {
    return (
        <div>
            <div className='container mx-auto mb-8 md:mb-16 px-4 md:px-0'>
                {/* <HeaderSection
                    breadcrumb="Home / <span class='font-bold text-primary'>Products</span>"
                    title="Our Products"
                    description="Offering solutions & services to address a spectrum of financial issues"
                /> */}
                <ProductMainSection />
            </div>
            <CTASection />
        </div>
    )
}

export default OurProducts