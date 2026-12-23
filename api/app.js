require('dotenv').config();
const express=require('express');const cors=require('cors');const helmet=require('helmet');const rateLimit=require('express-rate-limit');
if(!process.env.JWT_SECRET||process.env.JWT_SECRET.length<32||!process.env.DB_PASSWORD){console.error('Set DB_PASSWORD and JWT_SECRET (at least 32 characters) in api/.env');process.exit(1)}
const app=express();app.disable('x-powered-by');app.use(helmet());app.use(cors({origin:(process.env.CLIENT_ORIGIN||'http://localhost:3000').split(',')}));app.use(express.json({limit:'20kb'}));
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:'draft-7',legacyHeaders:false}),require('./routes/authRoutes'));
app.use('/api/users',require('./routes/userRoutes'));
app.use((req,res)=>res.status(404).json({message:'Not found'}));
app.use((err,req,res,next)=>{console.error(err);res.status(500).json({message:'Internal server error'})});
if(require.main===module){const db=require('./models/db');db.query('SELECT 1').then(()=>{app.listen(Number(process.env.PORT||5000),'0.0.0.0',()=>console.log('API listening on port '+(process.env.PORT||5000)))}).catch(e=>{console.error('Database connection failed:',e.message);process.exit(1)})}
module.exports=app;
