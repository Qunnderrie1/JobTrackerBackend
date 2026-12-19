import mongoose from "mongoose";



// Connect to the MongoDB Database
export const connectDB = async () => {

    const connect = await mongoose.connect("mongodb+srv://qunnderrie:q67LoYmQpeLxsaWZ@jobtracker.doeoj90.mongodb.net/");
    if (connect) {
        console.log(`Database Connected!`)
    }


}


