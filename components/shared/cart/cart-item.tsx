'use client';

import React from 'react';
import { CartLine } from '@/lib/cart-line';
import { PlusIcon } from '../icons';

interface Props {
    line: CartLine;
    onChangeQuantity: (quantity: number) => void;
    onRemove: () => void;
}

export const CartItem: React.FC<Props> = ({ line, onChangeQuantity, onRemove }) => (
    <div className="cart__item">
        <div className="cart__item-img">
            <img src={line.imageUrl} alt={line.name} />
        </div>
        <div className="cart__item-info">
            <h3>{line.name}</h3>
            {line.details && <p>{line.details}</p>}
            {line.extras && <p className="!text-sm">{line.extras}</p>}
        </div>
        <div className="cart__item-count">
            <button
                disabled={line.quantity === 1}
                onClick={() => onChangeQuantity(line.quantity - 1)}
                aria-label="Decrease quantity"
                className="button button--outline button--circle cart__item-count-minus">
                <PlusIcon />
            </button>
            <b>{line.quantity}</b>
            <button
                onClick={() => onChangeQuantity(line.quantity + 1)}
                aria-label="Increase quantity"
                className="button button--outline button--circle cart__item-count-plus">
                <PlusIcon />
            </button>
        </div>
        <div className="cart__item-price">
            <b>{line.totalPrice} £</b>
        </div>
        <div className="cart__item-remove">
            <button onClick={onRemove} aria-label="Remove item" className="button button--outline button--circle">
                <PlusIcon />
            </button>
        </div>
    </div>
);
