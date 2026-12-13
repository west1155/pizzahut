'use client'
import React from "react";
import Link from "next/link";
import { useShallow } from 'zustand/react/shallow';

import { useCartStore } from "@/components/store/cart";
import { CartLine } from "@/lib/cart-line";
import { CartIcon } from "./icons";

export const CartButton: React.FC = () => {
    const [totalAmount, items] = useCartStore(useShallow((state) => [state.totalAmount, state.items]));

    return (
        <Link href="/cart" className="button button--cart">
            <span>{totalAmount} £</span>
            <div className="button__delimiter" />
            <CartIcon />
            <span>{CartLine.count(items)}</span>
        </Link>
    );
};
