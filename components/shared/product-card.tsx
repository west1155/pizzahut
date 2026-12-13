'use client';

import React from 'react';
import { useShallow } from 'zustand/react/shallow';
import toast from 'react-hot-toast';

import { ChooseProductModal } from './modals/choose-product-modal';
import { AddIcon } from './icons';
import { useCartStore } from '@/components/store/cart';
import { DOUGH_TYPES } from '@/lib/cart-line';

import { Ingredient, ProductItem } from "@prisma/client";

export type ProductType = {
    id: number;
    name: string;
    price: number;
    imgURL: string
    className?: string;
    items?: ProductItem[];
    categoryName?: string;
    ingredients?: Ingredient[];
}

const unique = (values: (number | null)[]) =>
    [...new Set(values.filter((v): v is number => v !== null))].sort((a, b) => a - b);

export const ProductCard: React.FC<ProductType> = ({ id, name, price, imgURL, items = [], categoryName, ingredients }) => {
    const [openModal, setOpenModal] = React.useState(false);
    const [dough, setDough] = React.useState(items[0]?.pizzaType ?? null);
    const [size, setSize] = React.useState(items[0]?.size ?? null);
    const [addCartItem, cartItems] = useCartStore(useShallow((state) => [state.addCartItem, state.items]));

    const doughTypes = unique(items.map((i) => i.pizzaType));
    const sizes = unique(items.map((i) => i.size));
    // Fall back to any item of the chosen size when the exact dough/size combo isn't sold.
    const selected = items.find((i) => i.pizzaType === dough && i.size === size)
        ?? items.find((i) => i.size === size)
        ?? items[0];

    const addedCount = cartItems
        .filter((item) => item.productItem.product.id === id)
        .reduce((sum, item) => sum + item.quantity, 0);

    const onClickAdd = async () => {
        if (!selected) return;
        await addCartItem({ productItemId: selected.id, ingredients: [] });
        toast.success(`${name} added to cart!`);
    };

    return (
        <div className="pizza-block-wrapper">
            <div className="pizza-block">
                <div onClick={() => setOpenModal(true)}>
                    <img className="pizza-block__image" src={imgURL} alt={name} />
                    <h4 className="pizza-block__title">{name}</h4>
                </div>

                {(doughTypes.length > 0 || sizes.length > 0) && (
                    <div className="pizza-block__selector">
                        {doughTypes.length > 0 && (
                            <ul>
                                {doughTypes.map((type) => (
                                    <li key={type} onClick={() => setDough(type)}
                                        className={selected?.pizzaType === type ? 'active' : ''}>
                                        {DOUGH_TYPES[type]}
                                    </li>
                                ))}
                            </ul>
                        )}
                        {sizes.length > 0 && (
                            <ul>
                                {sizes.map((s) => (
                                    <li key={s} onClick={() => setSize(s)}
                                        className={selected?.size === s ? 'active' : ''}>
                                        {s} cm.
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}

                <div className="pizza-block__bottom">
                    <div className="pizza-block__price">{selected?.price ?? price} £</div>
                    <button onClick={onClickAdd} className="button button--outline button--add">
                        <AddIcon />
                        <span>Add</span>
                        {addedCount > 0 && <i>{addedCount}</i>}
                    </button>
                </div>
            </div>

            <ChooseProductModal
                product={{ id, name, imgURL, items, categoryName, ingredients }}
                open={openModal}
                onOpenChange={setOpenModal}
            />
        </div>
    );
};
