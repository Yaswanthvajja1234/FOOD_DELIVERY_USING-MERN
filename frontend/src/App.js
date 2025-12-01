import React, { useState } from "react";
import Restaurants from "./pages/Restaurants";
import CartPage from "./pages/CartPage";
import OrderTracker from "./pages/OrderTracker";
import Dashboard from "./pages/Dashboard";

function App() {
  const [route, setRoute] = useState("home");
  const [cart, setCart] = useState([]);
  const [currentOrderId, setCurrentOrderId] = useState(null);

  return (
    <div className="container">

      {/* HEADER */}
      <div className="header">
        <div className="title">Food Delivery - MERN Starter (Expanded UI)</div>
        <div className="nav">
          <button className="btn btn-ghost" onClick={() => setRoute("home")}>
            Restaurants
          </button>
          <button className="btn btn-ghost" onClick={() => setRoute("cart")}>
            Cart <span className="cart-pill">{cart.length}</span>
          </button>
          <button className="btn btn-ghost" onClick={() => setRoute("tracker")}>
            Order Tracker
          </button>
          <button
            className="btn btn-ghost"
            onClick={() => setRoute("dashboard")}
          >
            Dashboards
          </button>
        </div>
      </div>

      {/* ROUTES */}
      {route === "home" && (
        <Restaurants addToCart={(item) => setCart([...cart, item])} />
      )}

      {route === "cart" && (
        <CartPage
          cart={cart}
          setCart={setCart}
          placeOrder={(id) => {
            setCurrentOrderId(id);
            setRoute("tracker");
          }}
        />
      )}

      {route === "tracker" && <OrderTracker orderId={currentOrderId} />}

      {route === "dashboard" && <Dashboard />}
    </div>
  );
}

export default App;
