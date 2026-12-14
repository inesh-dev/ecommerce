import mongoose, {Schema} from "mongoose";
interface IUser {
    username: string;
    email: string;
    hashpassword: string;
    active: boolean;
}

const userSchema = new Schema<IUser>({
    username: { type: String, required: true, unique: true },
    email:{ type:String,required:true,unique:true},
    hashpassword:{type:String,required:true},
    active:{type:Boolean,default:true},
    
},
{
timestamps:true
});
export const User=mongoose.model<IUser>('User',userSchema)

interface IRole{
    name: string;
   
}

const roleSchema= new Schema<IRole>({
    name:{type:String,required:true,unique:true,enum:['admin','user']},
},
{
    timestamps:true
});
export const Role=mongoose.model<IRole>('Role',roleSchema)


const userRoleSchema = new Schema({
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    roleId: { type: Schema.Types.ObjectId, ref: 'Role', required: true },
},
{
    timestamps:true
});
userRoleSchema.index({ userId: 1, roleId: 1 }, { unique: true });
export const UserRole=mongoose.model('UserRole',userRoleSchema)
