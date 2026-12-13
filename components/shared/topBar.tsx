import { Categories } from "./categories";
import { Container } from "./container";
import { cn } from "@/lib/utils";
import React from "react";
import { SortPopup } from "@/components/shared/sortPopup";
import { PizzaOptionsModal } from "./modals/pizza-options-modal";

import { Category } from "@prisma/client";

type PropsType = {
    categories?: Category[];
    className?: string;
}
export const TopBar: React.FC<PropsType> = ({ categories, className }) => {
    return (
        <div className={cn('sticky top-0 bg-white z-20 py-5', className)}>
            <Container className="content__top gap-4">
                <div className="flex items-center gap-[10px] min-w-0">
                    <Categories items={categories || []} />
                    <PizzaOptionsModal />
                </div>
                <SortPopup />
            </Container>
        </div>
    )
}
