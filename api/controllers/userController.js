const db=require('../models/db');
const bcrypt=require('bcryptjs');
const view=u=>({id:u.id,name:u.name,email:u.email,role:u.role,created_at:u.created_at,updated_at:u.updated_at});
const validEmail=e=>typeof e==='string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length<=150;
exports.list=async(req,res,next)=>{try{const [rows]=await db.execute('SELECT id,name,email,role,created_at,updated_at FROM users ORDER BY id DESC LIMIT 200');res.json(rows)}catch(e){next(e)}};
exports.get=async(req,res,next)=>{try{const [rows]=await db.execute('SELECT id,name,email,role,created_at,updated_at FROM users WHERE id=?',[req.params.id]);if(!rows.length)return res.status(404).json({message:'User not found'});res.json(rows[0])}catch(e){next(e)}};
exports.create=async(req,res,next)=>{try{
 const {name,email,password}=req.body;
 if(typeof name!=='string'||!name.trim()||name.trim().length>100||!validEmail(email)||typeof password!=='string'||password.length<8||password.length>72)return res.status(400).json({message:'Valid name, email, password (8-72 characters) required'});
 const hash=await bcrypt.hash(password,12);
 const [r]=await db.execute('INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)',[name.trim(),email.toLowerCase().trim(),hash,'viewer']);res.status(201).json({id:r.insertId,name:name.trim(),email:email.toLowerCase().trim(),role:'viewer'});
 }catch(e){if(e.code==='ER_DUP_ENTRY')return res.status(409).json({message:'Email already registered'});next(e)}};
exports.update=async(req,res,next)=>{try{
 const {name,email}=req.body;
 if(typeof name!=='string'||!name.trim()||name.trim().length>100||!validEmail(email))return res.status(400).json({message:'Valid name and email required'});
 const [r]=await db.execute('UPDATE users SET name=?,email=? WHERE id=?',[name.trim(),email.toLowerCase().trim(),req.params.id]);if(!r.affectedRows)return res.status(404).json({message:'User not found'});
 res.json({message:'User updated'});
 }catch(e){if(e.code==='ER_DUP_ENTRY')return res.status(409).json({message:'Email already registered'});next(e)}};
exports.remove=async(req,res,next)=>{try{
 if(Number(req.params.id)===Number(req.user.id))return res.status(400).json({message:'Cannot delete your own account'});
 const [r]=await db.execute('DELETE FROM users WHERE id=?',[req.params.id]);if(!r.affectedRows)return res.status(404).json({message:'User not found'});res.json({message:'User deleted'});
 }catch(e){next(e)}};
