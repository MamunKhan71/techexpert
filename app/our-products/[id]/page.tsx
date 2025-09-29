import CTASection from "@/components/cta-section";
import { products } from "@/data/products-data";
import CompactProductShowcase from "./_components/compact-product-showcase";

interface ProductPageProps {
    params: {
        id: string;
    };
}

export function generateStaticParams() {
    return products.map((product) => ({
        id: product.id,
    }));
}
const ProductDetailsPage = ({ params }: ProductPageProps) => {
    const { id } = params
    const productDetails = products.find(product => product.id === id)
    return (
        <div className="space-y-16">
            <CompactProductShowcase
                title={`${productDetails?.title}`}
                description={`${productDetails?.description}`}
                features={productDetails?.features || []}
                image={`${productDetails?.image}`}
                screenshots={productDetails?.screenshots || []}
                techSpecs={productDetails?.techSpecs || { frontend: [], backend: [] }}
                video={productDetails?.video || ""}
            />
            <CTASection />
        </div>
    )
}

export default ProductDetailsPage
