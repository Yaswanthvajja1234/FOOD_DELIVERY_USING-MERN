import React from 'react';

export default function CartPage({ cart, setCart, placeOrder }){
  const total = cart.reduce((s,i)=> s + (i.price * (i.qty || 1)), 0);

  const removeAt = (idx) => {
    const c = [...cart]; c.splice(idx,1); setCart(c);
  };

  return (
    <div style={{display:'flex',gap:18,flexWrap:'wrap'}}>
      <div className="cart-list" style={{flex:1}}>
        <h3>Cart Items</h3>
        {cart.length === 0 && <div className="small-muted">Your cart is empty. Add items from the menu.</div>}
        {cart.map((c,idx) => (
          <div key={idx} style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:12,borderBottom:'1px solid rgba(15,23,42,0.04)'}}>
            <div>
              <div style={{fontWeight:700}}>{c.name} <span style={{fontSize:12,fontWeight:600,color:'#6b7280'}}>x{c.qty||1}</span></div>
              <div className="small-muted">{c.restName || ''}</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontWeight:800}}>₹{(c.price * (c.qty || 1)).toFixed(0)}</div>
              <button className="btn btn-ghost" onClick={()=>removeAt(idx)} style={{marginTop:8}}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Order Summary</h3>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:12}}>
          <div className="small-muted">Subtotal</div>
          <div style={{fontWeight:800}}>₹{total.toFixed(0)}</div>
        </div>
        <div style={{marginTop:12}}>
          <button className="btn btn-primary" style={{width:'100%'}} onClick={()=>{
            if(cart.length===0) return alert('Cart empty');
            // mock place order
            // backend expects: customer:null, restaurant, items, total
            const items = cart.map(i=>({ name:i.name, price:i.price, qty:i.qty || 1 }));
            const restaurant = cart[0].restaurantId;
            placeOrder && placeOrder('mock-order-id'); // frontend only; backend call happens in original CartPage flow
            alert('Order placed (mock). In full flow this would call backend endpoint.');
          }}>Place Order (mock)</button>
        </div>
      </div>
    </div>
  );
}
