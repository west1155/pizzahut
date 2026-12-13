'use client';
import React, { useEffect } from 'react';
import { ProductCard, ProductType } from "./product-card";
import { useIntersection } from "react-use";
import { useActiveId } from "@/components/store/category";

type PropsType = {
    className?: string;
    title: string;
    products: ProductType[];
    categoryId: number;
}

export const ProductsListGroup: React.FC<PropsType> = ({ className, title, products, categoryId }) => {
    const intersectionRef = React.useRef<HTMLDivElement>(null);
    const intersection = useIntersection(intersectionRef as React.RefObject<HTMLElement>, { threshold: 0.4 });
    const setActiveId = useActiveId((state) => state.setActiveId);

    useEffect(() => {
        if (intersection?.isIntersecting) {
            setActiveId(categoryId);
        }
    }, [intersection?.isIntersecting, categoryId, setActiveId]);

    return (
        <div className={className} ref={intersectionRef} id={title}>
            <h2 className="content__title">{title}</h2>
            <div className="content__items">
                {products.map((product) => (
                    <ProductCard key={product.id} {...product} />
                ))}
            </div>
        </div>
    );
};
