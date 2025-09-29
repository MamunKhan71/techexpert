// import { blogsDataTypes } from "@/data/blogs-data";
import Link from "next/link";

const ProductCards = ({ imageUrl, category, title, isVisible, id }: blogsDataTypes) => {
    return (
        <div className="space-y-3 w-full h-full">
            <Link className="w-full h-full" href={`/our-products/${id}`}>
                <img src={imageUrl} className="h-[336.327px] object-cover rounded-2xl w-full" alt={title} />
            </Link>
            {isVisible && (
                <div className="flex items-center gap-2 w-full">
                    <span className="h-2 w-2 rounded-full bg-[#D9D9D9]"></span>
                    <span className="text-xs">{category}</span>
                </div>
            )}

            <p className="text-xl md:leading-[32px] w-full">{title}</p>
        </div>
    );
};

export default ProductCards;
