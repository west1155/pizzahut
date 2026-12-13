'use client'

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, LogOut } from "lucide-react";
import { Container } from "./container";
import { Button } from "../ui/button";
import { SearchInput } from "./search-bar";
import { CartButton } from "./cartButton";
import { AuthModal } from "./modals/auth-modal";
import { useSession, signOut } from "next-auth/react";

import { useAuthModal } from "../store/auth-modal";
import { useCartStore } from "../store/cart";
import { removeCartToken } from "@/lib/get-cart-token";

export const Header: React.FC = () => {
    const { isOpen, onOpen, onClose } = useAuthModal();
    const fetchCart = useCartStore((state) => state.fetchCart);
    const clearCart = useCartStore((state) => state.clearCart);
    const { data: session, status } = useSession();
    const isCartPage = usePathname() === '/cart';
    const user = session?.user;

    // Lives in the header (always mounted) so the cart is loaded on every page, including /cart.
    React.useEffect(() => {
        if (status === 'authenticated') {
            fetchCart();
        } else if (status === 'unauthenticated') {
            removeCartToken();
            clearCart();
        }
    }, [fetchCart, clearCart, status]);

    const onLogout = async () => {
        await signOut();
        clearCart();
    };

    return (
        <header className="header">
            <Container className="header__inner">
                <Link href="/">
                    <div className="header__logo">
                        <img width="38" src="/pizza-logo.svg" alt="Pizza logo" />
                        <div>
                            <h1>React Pizza</h1>
                            <p>The most reactive pizza</p>
                        </div>
                    </div>
                </Link>

                {!isCartPage && <SearchInput className="max-w-[400px]" />}

                <div className="flex items-center gap-3">
                    <AuthModal open={isOpen} onClose={onClose} />

                    {!user ? (
                        <Button
                            onClick={onOpen}
                            variant="outline"
                            className="flex items-center gap-1 rounded-[30px] h-[49px] px-6 font-semibold"
                            loading={status === "loading"}
                        >
                            <User size={16} />
                            Sign In
                        </Button>
                    ) : (
                        <div className="flex items-center gap-2">
                            <span className="flex items-center gap-2 font-semibold">
                                <User size={16} />
                                {user.name || user.email?.split('@')[0]}
                            </span>
                            <Button variant="outline" size="icon" className="rounded-full" onClick={onLogout} aria-label="Log out">
                                <LogOut size={16} />
                            </Button>
                        </div>
                    )}

                    {!isCartPage && <CartButton />}
                </div>
            </Container>
        </header>
    )
}
