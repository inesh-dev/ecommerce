import mongoose from "mongoose";
interface IOrder {
    userId: mongoose.Types.ObjectId;
    productId: mongoose.Types.ObjectId;
    quantity: number;
    status: string;
    discount: number;
    totalPrice: number;
    shippingAddress: string;
    paymentMethod: string;
}
const orderSchema = new mongoose.Schema<IOrder>({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    status: { type: String, required: true, enum: ['pending', 'shipped', 'delivered', 'cancelled'], default: 'pending' },
    discount: { type: Number, default: 0 },
    totalPrice: { type: Number, required: true },
    shippingAddress: { type: String, required: true },
    paymentMethod: { type: String, required: true, enum:['credit_card','esewa','bank_transfer']},
},
{
timestamps:true
});
export const Order=mongoose.model<IOrder>('Order',orderSchema)
interface IOrderitems{
    orderId: mongoose.Types.ObjectId;
    productId: mongoose.Types.ObjectId;
    quantity: number;
    price: number;
}
const orderItemsSchema = new mongoose.Schema<IOrderitems>({
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: 'Order', required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
},
{
timestamps:true
});
orderItemsSchema.index({ orderId: 1, productId: 1 }, { unique: true });
export const OrderItems=mongoose.model<IOrderitems>('OrderItems',orderItemsSchema)