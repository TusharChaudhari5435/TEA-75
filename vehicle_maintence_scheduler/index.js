import express from 'express';
import schedulerRoutes from './routes/schdulerRoutes.js';
import authRoutes from './routes/authRoutes.js';
const app = express();

const Port = 3000;

app.use(express.json());
app.use('/api/auth', authRoutes);

app.use('/api', schedulerRoutes);

app.get('/',(req,res)=>{
    res.send("Hello World");
});

app.listen(Port,()=>{
    console.log(`Server is running on port ${Port}`);
});