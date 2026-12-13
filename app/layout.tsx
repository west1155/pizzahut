import React from 'react';
import './globals.css';
import { Nunito } from 'next/font/google';
import { Header } from "@/components/shared/header";

const nunito = Nunito({
    subsets: ['cyrillic'],
    variable: '--font-nunito',
    weight: ['400', '500', '600', '700', '800', '900'],
});

import { Toaster } from 'react-hot-toast';
import { Providers } from '@/components/shared/providers';

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html className={nunito.variable} lang="en" suppressHydrationWarning>
            <head>
                <link data-rh="true" rel="icon" href="/logo.png" />
                <title></title>
            </head>
            <body suppressHydrationWarning>
                <main>
                    <Providers>
                        <Header />
                        {children}
                    </Providers>
                </main>
            </body>
        </html>
    );
}
