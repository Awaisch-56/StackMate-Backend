import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI

    mongoose.connection.on('connected', () => console.log('MongoDB Connected!'));
    mongoose.connection.on('error', (err) => console.error('MongoDB Connection Error:', err));

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
    process.exit(1);
  }
};

export default connectDB;
