
import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log('Base de datos MongoDB conectada...');
  } catch (error) {
    console.error('Error al conectar la Base de Datos:', error.message);
    throw error; // 👈 importante para que index.js sepa que falló
  }
};

export default connectDB;