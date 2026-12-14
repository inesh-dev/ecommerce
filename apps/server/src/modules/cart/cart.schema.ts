import shcema from 'mongoose';
interface ICart {
    userId: shcema.Types.ObjectId;

}
const cartSchema = new shcema.Schema<ICart>({
    userId: { type: shcema.Schema.Types.ObjectId, ref: 'User', required: true },
},
    {
        timestamps: true
    });
export const Cart = shcema.model<ICart>('Cart', cartSchema)

interface ICartItems {
    cartId: shcema.Types.ObjectId;
    productId: shcema.Types.ObjectId;
    quantity: number;
}
const cartItemsSchema = new shcema.Schema<ICartItems>({
    cartId: { type: shcema.Schema.Types.ObjectId, ref: 'Cart', required: true },
    productId: { type: shcema.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
},
    {
        timestamps: true
    });
cartItemsSchema.index({ cartId: 1, productId: 1 }, { unique: true });
export const CartItems = shcema.model<ICartItems>('CartItems', cartItemsSchema)    
