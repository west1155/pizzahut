'use client'
import React from "react";
import { cn } from "@/lib/utils";
import { useActiveId } from "@/components/store/category";

import { Category } from "@prisma/client";

type PropsType = {
    items: Category[];
    className?: string;
}

export const Categories: React.FC<PropsType> = ({ items, className }) => {
    const categoryActiveId = useActiveId((state) => state.activeId);
    const setActiveId = useActiveId((state) => state.setActiveId);

    const scrollToCategory = (id: number, name: string) => {
        setActiveId(id);
        const element = document.getElementById(name);
        if (element) {
            const yOffset = -120; // height of the sticky top bar
            const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    return (
        <div className={cn('categories', className)}>
            <ul>
                {items.map((category) => (
                    <li
                        key={category.id}
                        onClick={() => scrollToCategory(category.id, category.name)}
                        className={categoryActiveId === category.id ? 'active' : ''}>
                        {category.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}
