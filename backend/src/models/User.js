import bcrypt, { compare } from 'bcryptjs';
import bcry from 'bcryptjs';
import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {nameu: {
        type: String,
        required: true,
        trim: true,
        minlength:3,
        maxlength:50,
        },
        email:{
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        Password: {
            type: String,
            reqired: true,
            minlength: 8
        },
    },
    {timestamps: true}
);

userSchema.pre('save',async function presave(){
    if (!this.isModified('Password')){
        return;
    }

    this.Password = await bcrypt.hash(this.Password,10);
    return;
})

userSchema.methods.comparePassword = function comparePassword
(rawPassword) 
    {return bcrypt.compare(rawPassword, this.Password);
};

userSchema.methods.toJSON = function Json() {
    const userSchema = this.toObject();
    delete userObject.Password;
    return userObject;
};

const user = mongoose.model(user,userSchema);

export default User;