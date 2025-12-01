const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req,res)=>{
    try{
        const { name,email,password,role } = req.body;
        const hashed = await bcrypt.hash(password,10);
        const u = new User({ name,email,password:hashed,role });
        await u.save();
        res.json({ ok:true, user: { id:u._id, name:u.name, email:u.email, role:u.role } });
    }catch(err){ console.error(err); res.status(400).json({ ok:false, error: err.message }); }
});

router.post('/login', async (req,res)=>{
    try{
        const { email,password } = req.body;
        const u = await User.findOne({ email });
        if(!u) return res.status(400).json({ ok:false, error:'User not found' });
        const match = await bcrypt.compare(password, u.password);
        if(!match) return res.status(400).json({ ok:false, error:'Invalid credentials' });
        const token = jwt.sign({ id:u._id, role:u.role }, process.env.JWT_SECRET || 'secret');
        res.json({ ok:true, token, user: { id:u._id, name:u.name, email:u.email, role:u.role } });
    }catch(err){ console.error(err); res.status(500).json({ ok:false, error: err.message }); }
});

module.exports = router;
