'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useShallow } from 'zustand/react/shallow';
import toast from 'react-hot-toast';

import { useCartStore } from '@/components/store/cart';
import { useAuthModal } from '@/components/store/auth-modal';
import { CartItem } from '@/components/shared/cart/cart-item';
import { CartEmpty } from '@/components/shared/cart/cart-empty';
import { ArrowLeftIcon, CartIcon, TrashIcon } from '@/components/shared/icons';
import { CartLine } from '@/lib/cart-line';

export default function CartPage() {
    const router = useRouter();
    const { data: session } = useSession();
    const { onOpen } = useAuthModal();
    const [items, totalAmount, loading, updateCartItem, removeCartItem, removeAllCartItems] = useCartStore(
        useShallow((state) => [
            state.items,
            state.totalAmount,
            state.loading,
            state.updateCartItem,
            state.removeCartItem,
            state.removeAllCartItems,
        ]),
    );

    if (!items.length) {
        return loading ? null : <CartEmpty />;
    }

    const onClickClear = () => {
        if (window.confirm('Clear the cart?')) removeAllCartItems();
    };

    const onClickRemove = (id: number) => {
        if (window.confirm('Do you really want to remove this item?')) removeCartItem(id);
    };

    const onClickPay = () => {
        if (!session) {
            onOpen();
            toast.error('Please login to checkout', { icon: '🔑' });
            return;
        }
        router.push('/checkout');
    };

    return (
        <div className="container--cart w-[90%]">
            <div className="cart">
                <div className="cart__top">
                    <h2 className="content__title">
                        <CartIcon />
                        Cart
                    </h2>
                    <button onClick={onClickClear} className="cart__clear">
                        <TrashIcon />
                        <span>Clear cart</span>
                    </button>
                </div>

                <div>
                    {items.map((item) => (
                        <CartItem
                            key={item.id}
                            line={new CartLine(item)}
                            onChangeQuantity={(quantity) => updateCartItem(item.id, { quantity })}
                            onRemove={() => onClickRemove(item.id)}
                        />
                    ))}
                </div>

                <div className="cart__bottom">
                    <div className="cart__bottom-details">
                        <span>Total items: <b>{CartLine.count(items)} pcs.</b></span>
                        <span>Order total: <b>{totalAmount} £</b></span>
                    </div>
                    <div className="cart__bottom-buttons">
                        <Link href="/" className="button button--outline go-back-btn">
                            <ArrowLeftIcon />
                            <span>Go back</span>
                        </Link>
                        <button onClick={onClickPay} className="button pay-btn">
                            <span>Pay now</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
