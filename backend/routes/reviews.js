const express = require('express');
const Review = require('../models/Review');
const router = express.Router();

router.post('/', async (req,res)=>{
    try{
        const rv = new Review(req.body);
        await rv.save();
        res.json({ ok:true, review: rv });
    }catch(err){ res.status(400).json({ ok:false, error:err.message }); }
});

router.get('/restaurant/:rid', async (req,res)=>{
    try{
        const reviews = await Review.find({ restaurant: req.params.rid }).sort({ createdAt:-1 }).limit(200);
        res.json({ ok:true, reviews });
    }catch(err){ res.status(500).json({ ok:false, error:err.message }); }
});

module.exports = router;
