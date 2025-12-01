import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { BACKEND } from '../config';
import axios from 'axios';

export default function OrderTracker({ orderId }){
    const [order, setOrder] = useState(null);
    const [status, setStatus] = useState(orderId ? 'loading' : 'no-order');
    useEffect(()=>{
        if(!orderId) return;
        const s = io(BACKEND.replace('http','ws'));
        s.emit('joinOrderRoom', orderId);
        s.on('orderUpdated', (data)=>{
            if(data.orderId === orderId){ setStatus(data.status); }
        });
        axios.get(BACKEND + '/api/orders/' + orderId).then(r=>{ setOrder(r.data.order); setStatus(r.data.order.status); }).catch(console.error);
        return ()=>{ s.emit('leaveOrderRoom', orderId); s.disconnect(); }
    }, [orderId]);
    return (
        <div>
            <h3>Order Tracker</h3>
            {!orderId && <p>No recent order. Place one from Cart.</p>}
            {orderId && <div className="card"><div><b>Order ID</b> {orderId}</div><div><b>Status</b> {status}</div></div>}
        </div>
    )
}
