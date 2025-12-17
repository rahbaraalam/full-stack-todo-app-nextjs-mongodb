import mongoose from "mongoose"

export const ConnectDb = async ()=>{
    await mongoose.connect('mongodb+srv://rahbar:rahbardb@cluster0.i1ydhjn.mongodb.net/todo-app')
    console.log('db connected')
}