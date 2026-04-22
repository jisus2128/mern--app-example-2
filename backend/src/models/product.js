import { setRandomFallback } from "bcryptjs";
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true,
            minlength:2,
            maxlength:100
        },
        description:{
            type: String,
            required: true,
            trim: true,
            maxlength: 450
        },
        price:{
            type:Number,
            required: true,
            min:0
        },
        stock:{
            type:Number,
            required: true,
            min:0,
            default:0
        },
        image:{
            type:String,
            default:''
        },
        createdby:{
            type: mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true,
            index:true
        }
    },
    {timestamps:true}
);

const product = mongoose.model('product', productSchema);

export default product;