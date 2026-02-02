const mongoose = require('mongoose');
 
const Mongo = async () => {
  try {
    const client = await mongoose.connect(process.env.MONGO_URL);
    console.log('MongoDB connected');
    return client;

  }
    catch (error) {console.log("MongoDB connection error:", error);}
}
exports.Mongo = Mongo;