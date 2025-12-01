import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BACKEND } from '../config';
export default function Dashboard(){
    const [restaurantId, setRestaurantId] = useState('');
    const [driverId, setDriverId] = useState('');
    const [orders, setOrders] = useState([]);
    const fetchRest = async ()=>{
        if(!restaurantId) return alert('Enter restaurant id (use seeded data)');
        const r = await axios.get(BACKEND + '/api/orders/restaurant/' + restaurantId);
        setOrders(r.data.orders);
    };
    const fetchDriver = async ()=>{
        if(!driverId) return alert('Enter driver id');
        const r = await axios.get(BACKEND + '/api/orders/driver/' + driverId);
        setOrders(r.data.orders);
    };
    const updateStatus = async (id, status)=>{
        await axios.put(BACKEND + '/api/orders/' + id + '/status', { status, driver: driverId || null });
        alert('Updated');
    };
    return (
        <div>
            <h3>Dashboards</h3>
            <div className="card">
                <h4>Restaurant Dashboard</h4>
                <input placeholder="restaurant id" value={restaurantId} onChange={e=>setRestaurantId(e.target.value)} />
                <button className="btn" onClick={fetchRest}>Load Orders</button>
            </div>
            <div className="card">
                <h4>Driver Dashboard</h4>
                <input placeholder="driver id" value={driverId} onChange={e=>setDriverId(e.target.value)} />
                <button className="btn" onClick={fetchDriver}>Load Driver Orders</button>
            </div>
            <div>
                {orders.map(o=> (
                    <div className="card" key={o._id}>
                        <div><b>Order</b> {o._id}</div>
                        <div><b>Status</b> {o.status}</div>
                        <div>Total: ₹{o.total}</div>
                        <div className="flex">
                            <button className="btn" onClick={()=>updateStatus(o._id, 'accepted')}>Accept</button>
                            <button className="btn" onClick={()=>updateStatus(o._id, 'preparing')}>Preparing</button>
                            <button className="btn" onClick={()=>updateStatus(o._id, 'on_the_way')}>On the way</button>
                            <button className="btn" onClick={()=>updateStatus(o._id, 'delivered')}>Delivered</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
