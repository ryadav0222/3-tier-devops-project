const jwt = require('jsonwebtoken');
module.exports = (req,res,next) => {
 const token = /^Bearer (.+)$/i.exec(req.headers.authorization || '')?.[1];
 if(!token) return res.status(401).json({message:'Authentication required'});
 try {req.user = jwt.verify(token,process.env.JWT_SECRET,{algorithms:['HS256']}); next();}
 catch {return res.status(401).json({message:'Invalid or expired token'});}
};
