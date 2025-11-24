import 'dotenv/config'; 
import express from 'express';
import morgan from 'morgan';
import connectDB from './src/config/db.js';
import cors from 'cors';
import ProductRoutes from './src/routes/Product.routes.js';
import OrderRoutes from './src/routes/Orders.routes.js';
import AuthRoutes from './src/routes/Auth.routes.js';
import UsersRoutes from './src/routes/users.routes.js';

const app = express();

//crear middlewares
app.use(express.json());   //permite procesar cuerpos de solicitudes
app.use(morgan('dev'));  //muestra peticiones en el servidor

const origenesPermitidos = ["http://127.0.0.1:5500"];

const corsOptions = {
  origin: (origin, callback) => {
    if(!origin || origenesPermitidos.includes(origin)){
      callback(null,true)
    }else{
      callback(new Error('Cliente no permitido'));
    }
  }
}

app.use(cors(corsOptions));

//configuracion del puerto
const PORT = process.env.PORT || 5000;

//routes
app.use('/api/products', ProductRoutes);
app.use('/api/orders', OrderRoutes);
app.use('/api/auth', AuthRoutes);   // /api/auth/register y /api/auth/login
app.use('/api/users', UsersRoutes); // ABM usuarios (solo admin)

//ponemos en escuchas el servidor
const startServer = async () => {
  try {
    await connectDB(); // esperamos a la BD
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error('No se pudo iniciar el servidor:', error.message);
  }
};

startServer();








