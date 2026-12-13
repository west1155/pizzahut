import React from "react";

import { Container } from "@/components/shared/container";
import { ProductsListGroup, TopBar } from "@/components/shared";
import ScrollToTopButton from "@/components/ui/scroll_up_button";
import { prisma } from "@/prisma/prisma-client";

export default async function Home({ searchParams }: { searchParams: Promise<{ priceFrom?: string, priceTo?: string, ingredients?: string, pizzaTypes?: string, sizes?: string, sortBy?: string }> }) {
    const { priceFrom, priceTo, ingredients: selectedIngredients, pizzaTypes, sizes, sortBy } = await searchParams;

    const categories = await prisma.category.findMany({
        include: {
            products: {
                where: {
                    items: {
                        some: {
                            price: {
                                gte: Number(priceFrom) || 0,
                                lte: Number(priceTo) || 1000,
                            },
                            ...(pizzaTypes ? {
                                pizzaType: {
                                    in: pizzaTypes.split(',').map(Number)
                                }
                            } : {}),
                            ...(sizes ? {
                                size: {
                                    in: sizes.split(',').map(Number)
                                }
                            } : {})
                        }
                    },
                    ...(selectedIngredients ? {
                        ingredients: {
                            some: {
                                id: {
                                    in: selectedIngredients.split(',').map(Number)
                                }
                            }
                        }
                    } : {})
                },
                include: {
                    items: true,
                    ingredients: true,
                },
            }
        }
    });

    // Manual sorting because Prisma doesn't support complex sorting on nested relations easily
    const sortedCategories = categories.map((category) => ({
        ...category,
        products: [...category.products].sort((a, b) => {
            if (sortBy === 'price_asc') {
                return (a.items[0]?.price || 0) - (b.items[0]?.price || 0);
            }
            // price_desc is now the default
            return (b.items[0]?.price || 0) - (a.items[0]?.price || 0);
        }),
    }));

    const visibleCategories = sortedCategories.filter((category) => category.products.length > 0);

    return <>
        <ScrollToTopButton />
        <TopBar categories={visibleCategories} className="mt-10" />
        <Container className="content">
            {visibleCategories.map((category) => (
                <ProductsListGroup
                    key={category.id}
                    title={category.name}
                    products={category.products.map(p => ({
                        id: p.id,
                        name: p.name,
                        price: p.items[0]?.price || 0,
                        imgURL: p.imageUrl,
                        items: p.items,
                        categoryName: category.name,
                        ingredients: p.ingredients,
                    }))}
                    categoryId={category.id}
                />
            ))}
        </Container>
    </>
}
