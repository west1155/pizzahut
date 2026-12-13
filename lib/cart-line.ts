import type { CartItemDTO } from '@/components/store/cart';

export const DOUGH_TYPES: Record<number, string> = { 1: 'traditional', 2: 'thin' };

/** One row of the cart: wraps the API DTO and owns all pricing/label logic for it. */
export class CartLine {
    constructor(private readonly item: CartItemDTO) {}

    get id() { return this.item.id; }
    get quantity() { return this.item.quantity; }
    get name() { return this.item.productItem.product.name; }
    get imageUrl() { return this.item.productItem.product.imageUrl; }

    get unitPrice(): number {
        return this.item.productItem.price + this.item.ingredients.reduce((sum, ing) => sum + ing.price, 0);
    }

    get totalPrice(): number {
        return this.unitPrice * this.quantity;
    }

    /** e.g. "thin dough, 30 cm." – empty for non-pizza products. */
    get details(): string {
        const { size, pizzaType } = this.item.productItem;
        if (!size) return '';
        const dough = pizzaType ? `${DOUGH_TYPES[pizzaType]} dough, ` : '';
        return `${dough}${size} cm.`;
    }

    /** e.g. "+ Cheese border, Ham" – empty when no extra ingredients were added. */
    get extras(): string {
        return this.item.ingredients.length ? `+ ${this.item.ingredients.map((i) => i.name).join(', ')}` : '';
    }

    static total(items: CartItemDTO[]): number {
        return items.reduce((sum, item) => sum + new CartLine(item).totalPrice, 0);
    }

    static count(items: CartItemDTO[]): number {
        return items.reduce((sum, item) => sum + item.quantity, 0);
    }
}
