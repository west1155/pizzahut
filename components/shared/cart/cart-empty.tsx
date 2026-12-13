import React from 'react';
import Link from 'next/link';

export const CartEmpty: React.FC = () => (
    <div className="cart cart--empty">
        <h2>
            Your cart is empty <span>😕</span>
        </h2>
        <p>
            Most likely, you haven&apos;t ordered a pizza yet.
            <br />
            To order a pizza, go to the main page.
        </p>
        <img src="/empty-cart.png" alt="Empty cart" />
        <Link href="/" className="button button--black">
            <span>Go back</span>
        </Link>
    </div>
);
