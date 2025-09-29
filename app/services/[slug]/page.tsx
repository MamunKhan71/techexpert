import { serviceDetailsData } from "@/data/service-data-details";
import { Metadata } from "next";
import OurServicesComponent from "./_components/page";

interface ServicePageProps {
    params: {
        slug: string;
    };
}
export function generateStaticParams() {
    return Object.keys(serviceDetailsData).map((slug) => ({
        slug,
    }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = params;
    const serviceDetail = serviceDetailsData[slug];

    return {
        title: serviceDetail?.title || "Service",
        description: serviceDetail?.description || "Service Details",
        openGraph: {
            images: [
                {
                    url: serviceDetail?.image || "/default-og-image.webp",
                }
            ]
        }
    };
}

export default async function ServicePage({ params }: ServicePageProps) {
    const { slug } = params;
    const serviceDetail = serviceDetailsData[slug];

    if (!serviceDetail) {
        return <div>Service not found</div>;
    }

    return <OurServicesComponent serviceData={serviceDetail} />;
}
