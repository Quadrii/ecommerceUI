import React from 'react';
import ProductList from "@/components/productList";

const Page =async ({category, params}:{category: string, params:"homepage" | "products"}) => {
    return (
        <div>
            <ProductList category={category} params='products' />
        </div>
    );
};

export default Page;