import mongoose, { connect } from 'mongoose';

const connectDB = async (mongoURI) => {
   if(!mongoURI) {
    throw new error('mongo_URI is required')
   } 

   mongoose.set('strictQuery', true)
   await mongoose.connect(mongoURI)
   console.log('mongoDB connected')
}

export default connectDB;