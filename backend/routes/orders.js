const express = require('express');
const Order = require('../models/Order');
const router = express.Router();

// place order (customer)
router.post('/', async (req,res)=>{
    try{
        const io = req.app.get('io');
        const o = new Order(req.body);
        await o.save();
        // emit to order room so clients can join by id
        io.to(o._id.toString()).emit('orderUpdated', { orderId: o._id, status: o.status });
        res.json({ ok:true, order: o });
    }catch(err){ res.status(400).json({ ok:false, error:err.message }); }
});

// update status (restaurant or driver)
router.put('/:id/status', async (req,res)=>{
    try{
        const io = req.app.get('io');
        const o = await Order.findById(req.params.id);
        if(!o) return res.status(404).json({ ok:false, error:'Order not found' });
        o.status = req.body.status;
        if(req.body.driver) o.driver = req.body.driver;
        await o.save();
        io.to(o._id.toString()).emit('orderUpdated', { orderId: o._id, status: o.status });
        res.json({ ok:true, order: o });
    }catch(err){ res.status(500).json({ ok:false, error:err.message }); }
});

// get orders for restaurant
router.get('/restaurant/:rid', async (req,res)=>{
    try{
        const orders = await Order.find({ restaurant: req.params.rid }).sort({ createdAt:-1 }).limit(200);
        res.json({ ok:true, orders });
    }catch(err){ res.status(500).json({ ok:false, error:err.message }); }
});

// get orders for driver
router.get('/driver/:did', async (req,res)=>{
    try{
        const orders = await Order.find({ driver: req.params.did }).sort({ createdAt:-1 }).limit(200);
        res.json({ ok:true, orders });
    }catch(err){ res.status(500).json({ ok:false, error:err.message }); }
});

// get single
router.get('/:id', async (req,res)=>{
    try{
        const o = await Order.findById(req.params.id);
        res.json({ ok:true, order: o });
    }catch(err){ res.status(500).json({ ok:false, error:err.message }); }
});

module.exports = router;
