const db=require('../models/db');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const validEmail = email => typeof email==='string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length<=150;
const validPassword = pwd => typeof pwd==='string' && pwd.length>=8 && pwd.length<=72;
const publicUser = u => ({id:u.id,name:u.name,email:u.email,role:u.role});
exports.register=async(req,res,next)=>{try{
 const {name,email,password}=req.body;
 if(typeof name!=='string'||!name.trim()||name.trim().length>100||!validEmail(email)||!validPassword(password)) return res.status(400).json({message:'Name, valid email, and password (8-72 characters) required'});
 const hash=await bcrypt.hash(password,12);
 const [result]=await db.execute('INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)',[name.trim(),email.toLowerCase().trim(),hash,'viewer']);
 res.status(201).json({id:result.insertId,name:name.trim(),email:email.toLowerCase().trim(),role:'viewer'});
 }catch(e){if(e.code==='ER_DUP_ENTRY') return res.status(409).json({message:'Email already registered'});next(e)}};
exports.login=async(req,res,next)=>{try{
 const {email,password}=req.body;
 if(!validEmail(email)||typeof password!=='string') return res.status(400).json({message:'Valid email and password required'});
 const [rows]=await db.execute('SELECT id,name,email,password,role FROM users WHERE email=?',[email.toLowerCase().trim()]);
 if(!rows.length || !(await bcrypt.compare(password,rows[0].password))) return res.status(401).json({message:'Invalid credentials'});
 const u=rows[0];const token=jwt.sign({id:u.id,role:u.role},process.env.JWT_SECRET,{expiresIn:'2h',algorithm:'HS256'});
 res.json({token,user:publicUser(u)});
 }catch(e){next(e)}};
