
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import methodOverride from 'method-override';
import supplierRoutes from './routes/supplierRoutes.js';
import productRoutes from './routes/productRoutes.js';

dotenv.config();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// DB connect
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mvc_crud_product_supplier';
mongoose.connect(mongoUri).then(()=>{
  console.log('MongoDB connected');
}).catch(err=>{
  console.error('MongoDB connection error:', err.message);
});

// Middlewares
app.use(morgan('dev'));
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// View engine
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Locals
app.locals.title = 'Products & Suppliers CRUD';

// Routes
app.get('/', (req,res)=> res.render('index'));
app.use('/suppliers', supplierRoutes);
app.use('/products', productRoutes);

// 404 handler
app.use((req,res)=>{
  res.status(404).render('index', { message: 'Không tìm thấy trang bạn yêu cầu.' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running at http://localhost:${PORT}`));
