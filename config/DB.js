import mongoose from 'mongoose';

const databaseConnection = async () => {
  await mongoose.connect('mongodb://localhost:27017/postify');
  console.log('Database connected successfully');
};

export default databaseConnection;
