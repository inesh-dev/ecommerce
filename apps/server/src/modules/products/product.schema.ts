import mongoose, {Schema} from "mongoose";
interface IProduct {
    SKU: string;
    name: string;
    description: string;
    regularPrice: number;
    discountPrice: number;
    quantity: number;
    taxable: boolean;
}

const productSchema = new Schema<IProduct>({
    SKU: { type: String, required: true, unique: true },
    name: { type: String, required: true, unique: true },
    description:{ type:String,required:true},
    regularPrice:{type:Number,required:true},
    discountPrice:{type:Number,required:true},
    quantity:{type:Number,required:true},
    taxable:{type:Boolean,default:true},
},
{
timestamps:true
});
export const Product=mongoose.model<IProduct>('Product',productSchema)
interface ICategory{
        name: string;
}

const CategorySchema=new Schema<ICategory>({
    name:{type:String,required:true,unique:true},
},
{
    timestamps:true
});
export const Category=mongoose.model<ICategory>('Category',CategorySchema)

const productCategorySchema = new Schema({
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
},
{
    timestamps:true
});
productCategorySchema.index({ productId: 1, categoryId: 1 }, { unique: true });
export const ProductCategoryMapping=mongoose.model('ProductCategoryMapping',productCategorySchema)

interface Itag{
    name: string;
}

const TagSchema=new Schema<Itag>({
    name:{type:String,required:true,unique:true},
},
{
    timestamps:true
});
export const Tag=mongoose.model<Itag>('Tag',TagSchema)

const productTagSchema = new Schema({
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    tagId: { type: Schema.Types.ObjectId, ref: 'Tag', required: true },
},
{
    timestamps:true
});
productTagSchema.index({ productId: 1, tagId: 1 }, { unique: true });
export const ProductTagMapping=mongoose.model('ProductTagMapping',productTagSchema)

interface IStatus{
    name: string;
}
const StatusSchema=new Schema<IStatus>({
    name:{type:String,required:true,unique:true},
},
{
    timestamps:true
});
export const Status=mongoose.model<IStatus>('Status',StatusSchema)

const productStatusSchema = new Schema({
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
    statusId: { type: Schema.Types.ObjectId, ref: 'Status', required: true },
},
{
    timestamps:true
});
productStatusSchema.index({ productId: 1, statusId: 1 }, { unique: true });