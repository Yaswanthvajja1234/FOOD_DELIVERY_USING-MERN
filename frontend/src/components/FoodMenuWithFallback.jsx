// src/components/FoodMenuWithFallback.jsx
import React, { useEffect, useState } from "react";

/**
 * Tries to fetch from /api/restaurants
 * If fetch fails or returns empty, falls back to sample data (50 items).
 * Currency displayed as Indian Rupees (₹).
 */

const sampleRestaurants = [
  {
    _id: "r1",
    name: "Bella Pizza",
    items: [
      { id: "m1", name: "Margherita Pizza", price: 199, desc: "Tomato, mozzarella, basil.", img: "https://images.unsplash.com/photo-1601924582975-9b9b0e7d1d0b?auto=format&fit=crop&w=800&q=60" },
      { id: "m2", name: "Pepperoni Pizza", price: 249, desc: "Spicy pepperoni & cheese.", img: "https://images.unsplash.com/photo-1548365328-9f6b2c6fc3b9?auto=format&fit=crop&w=800&q=60" },
      { id: "m3", name: "Farmhouse Pizza", price: 269, desc: "Veggies, cheese & herbs.", img: "https://images.unsplash.com/photo-1601924582975-9b9b0e7d1d0b?auto=format&fit=crop&w=800&q=60" },
      { id: "m4", name: "BBQ Chicken Pizza", price: 299, desc: "BBQ sauce, chicken & onions.", img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=60" },
      { id: "m5", name: "Cheese Burst Pizza", price: 319, desc: "Extra cheese cheese burst.", img: "https://images.unsplash.com/photo-1548365328-9f6b2c6fc3b9?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r2",
    name: "Noodle House",
    items: [
      { id: "m6", name: "Spicy Ramen", price: 179, desc: "Rich broth, chili oil, egg.", img: "https://images.unsplash.com/photo-1543353071-087092ec393a?auto=format&fit=crop&w=800&q=60" },
      { id: "m7", name: "Veg Chowmein", price: 139, desc: "Stir-fried noodles & veggies.", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=60" },
      { id: "m8", name: "Chicken Schezwan", price: 189, desc: "Spicy schezwan chicken noodles.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60" },
      { id: "m9", name: "Hakka Noodles", price: 149, desc: "Classic Hakka style noodles.", img: "https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?auto=format&fit=crop&w=800&q=60" },
      { id: "m10", name: "Manchurian Gravy (Veg)", price: 169, desc: "Crispy veg balls in gravy.", img: "https://images.unsplash.com/photo-1562967916-eb82221dfb36?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r3",
    name: "Burger Point",
    items: [
      { id: "m11", name: "Classic Cheeseburger", price: 159, desc: "Juicy patty, cheddar & sauce.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=60" },
      { id: "m12", name: "Bacon Burger", price: 199, desc: "Bacon strips & special sauce.", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=60" },
      { id: "m13", name: "Veggie Burger", price: 129, desc: "Crispy veg patty & greens.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60" },
      { id: "m14", name: "Double Patty Burger", price: 229, desc: "Two patties for big appetite.", img: "https://images.unsplash.com/photo-1606755962777-3b93f6d3b6eb?auto=format&fit=crop&w=800&q=60" },
      { id: "m15", name: "Zinger Burger", price: 179, desc: "Spicy fried chicken fillet.", img: "https://images.unsplash.com/photo-1606755962777-3b93f6d3b6eb?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r4",
    name: "Sweets & Treats",
    items: [
      { id: "m16", name: "Chocolate Brownie", price: 89, desc: "Gooey chocolate center.", img: "https://images.unsplash.com/photo-1599785209707-3f6b5a1f5f4d?auto=format&fit=crop&w=800&q=60" },
      { id: "m17", name: "Vanilla Ice Cream", price: 59, desc: "Classic vanilla scoop.", img: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=60" },
      { id: "m18", name: "Chocolate Ice Cream", price: 69, desc: "Rich chocolate scoop.", img: "https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&fit=crop&w=800&q=60" },
      { id: "m19", name: "Strawberry Shake", price: 99, desc: "Fresh strawberry shake.", img: "https://images.unsplash.com/photo-1484981184820-2e84ea0e2f89?auto=format&fit=crop&w=800&q=60" },
      { id: "m20", name: "Gulab Jamun (2 pcs)", price: 79, desc: "Warm syrupy dumplings.", img: "https://images.unsplash.com/photo-1612874748592-3a9b7f6f3b41?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r5",
    name: "Grill & Skewers",
    items: [
      { id: "m21", name: "Tandoori Chicken", price: 249, desc: "Smoky marinated chicken.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=60" },
      { id: "m22", name: "Chicken Seekh Kebab", price: 199, desc: "Minced spiced kebab.", img: "https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?auto=format&fit=crop&w=800&q=60" },
      { id: "m23", name: "Paneer Tikka", price: 179, desc: "Marinated paneer cubes.", img: "https://images.unsplash.com/photo-1594007654868-22b1a9d1a8a3?auto=format&fit=crop&w=800&q=60" },
      { id: "m24", name: "Fish Tikka", price: 229, desc: "Spiced grilled fish.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60" },
      { id: "m25", name: "Mutton Chops", price: 299, desc: "Tender spiced chops.", img: "https://images.unsplash.com/photo-1532634726-8b9fb99825b6?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r6",
    name: "Street Bites",
    items: [
      { id: "m26", name: "Veg Samosa (2 pcs)", price: 49, desc: "Crispy pastry with spiced potato.", img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=60" },
      { id: "m27", name: "Aloo Tikki", price: 69, desc: "Potato patty with chutneys.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60" },
      { id: "m28", name: "Chole Bhature", price: 139, desc: "Spiced chickpeas & fried bread.", img: "https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?auto=format&fit=crop&w=800&q=60" },
      { id: "m29", name: "Pav Bhaji", price: 129, desc: "Buttery pav & spicy bhaji.", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=60" },
      { id: "m30", name: "Vada Pav", price: 59, desc: "Mumbai's famous spicy snack.", img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r7",
    name: "Dessert Corner",
    items: [
      { id: "m31", name: "Black Forest Cake (slice)", price: 149, desc: "Rich chocolate & cherries.", img: "https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?auto=format&fit=crop&w=800&q=60" },
      { id: "m32", name: "Red Velvet Cake (slice)", price: 159, desc: "Cream cheese frosting.", img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=60" },
      { id: "m33", name: "Cheesecake (slice)", price: 169, desc: "Creamy classic cheesecake.", img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=60" },
      { id: "m34", name: "Brownie Sundae", price: 129, desc: "Brownie with ice cream.", img: "https://images.unsplash.com/photo-1599785209707-3f6b5a1f5f4d?auto=format&fit=crop&w=800&q=60" },
      { id: "m35", name: "Kulfi Falooda", price: 119, desc: "Traditional kulfi with falooda.", img: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r8",
    name: "Fries & Sides",
    items: [
      { id: "m36", name: "Classic French Fries", price: 79, desc: "Crispy salted fries.", img: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=800&q=60" },
      { id: "m37", name: "Cheesy Fries", price: 119, desc: "Loaded fries with cheese.", img: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=60" },
      { id: "m38", name: "Masala Fries", price: 99, desc: "Fries with Indian masala.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60" },
      { id: "m39", name: "Peri Peri Fries", price: 109, desc: "Spicy peri peri seasoning.", img: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=60" },
      { id: "m40", name: "Garlic Parmesan Fries", price: 129, desc: "Garlicky, cheesy fries.", img: "https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r9",
    name: "Global Eats",
    items: [
      { id: "m41", name: "Sushi Platter", price: 399, desc: "Assorted sushi pieces.", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=60" },
      { id: "m42", name: "Pad Thai", price: 229, desc: "Thai rice noodles & peanuts.", img: "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=800&q=60" },
      { id: "m43", name: "Butter Chicken", price: 249, desc: "Creamy tomato chicken curry.", img: "https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?auto=format&fit=crop&w=800&q=60" },
      { id: "m44", name: "Paneer Butter Masala", price: 199, desc: "Creamy paneer curry.", img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=60" },
      { id: "m45", name: "Fish & Chips", price: 279, desc: "Crispy fish with fries.", img: "https://images.unsplash.com/photo-1547752871-7f2b6b25d9c4?auto=format&fit=crop&w=800&q=60" }
    ]
  },
  {
    _id: "r10",
    name: "Bakes & Rolls",
    items: [
      { id: "m46", name: "Chicken Shawarma Roll", price: 159, desc: "Middle-eastern marinated chicken.", img: "https://images.unsplash.com/photo-1562967916-eb82221dfb36?auto=format&fit=crop&w=800&q=60" },
      { id: "m47", name: "Paneer Wrap", price: 139, desc: "Spiced paneer & salad.", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=60" },
      { id: "m48", name: "Egg Roll", price: 99, desc: "Egg & veggies in roll.", img: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&w=800&q=60" },
      { id: "m49", name: "Club Sandwich", price: 159, desc: "Triple decker sandwich.", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=60" },
      { id: "m50", name: "Garlic Bread", price: 79, desc: "Buttery garlic slices.", img: "https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?auto=format&fit=crop&w=800&q=60" }
    ]
  }
];

export default function FoodMenuWithFallback() {
  const [restaurants, setRestaurants] = useState([]);
  const [selectedRestaurant, setSelectedRestaurant] = useState("all");
  const [cart, setCart] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const apiBase = process.env.REACT_APP_API_URL || "";
    fetch(`${apiBase}/api/restaurants`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Network response not ok");
        const data = await res.json();
        if (!Array.isArray(data) || data.length === 0) throw new Error("No items");
        setRestaurants(data);
      })
      .catch((err) => {
        console.warn("Failed to fetch restaurants — using sample data. Error:", err.message);
        setRestaurants(sampleRestaurants);
      });
  }, []);

  const visibleItems = restaurants
    .filter(r => selectedRestaurant === "all" ? true : r._id === selectedRestaurant)
    .flatMap(r => r.items.map(i => ({ ...i, restaurantName: r.name })))
    .filter(item => item.name.toLowerCase().includes(query.toLowerCase()) || item.restaurantName.toLowerCase().includes(query.toLowerCase()));

  function addToCart(item) {
    setCart(prev => {
      const found = prev.find(p => p.id === item.id);
      if (found) return prev.map(p => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      return [...prev, { ...item, qty: 1 }];
    });
  }
  function changeQty(id, delta) {
    setCart(prev => prev.map(p => p.id === id ? { ...p, qty: Math.max(1, p.qty + delta) } : p));
  }
  function removeFromCart(id) {
    setCart(prev => prev.filter(p => p.id !== id));
  }

  const total = cart.reduce((s, c) => s + c.price * c.qty, 0);

  // Simple styles inline to avoid Tailwind dependency
  return (
    <div style={{ padding: 24, fontFamily: "system-ui, sans-serif", background: "#f6f9fb", minHeight: "100vh" }}>
      <header style={{ display: "flex", justifyContent: "space-between", maxWidth: 1200, margin: "0 auto 20px" }}>
        <div>
          <h1 style={{ margin: 0, color: "#0f172a" }}>Food Delivery - MERN Starter</h1>
          <p style={{ margin: "6px 0 0", color: "#475569" }}>Browse items — add directly to cart</p>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search foods or restaurants..."
            style={{ padding: "12px 14px", borderRadius: 12, border: "2px solid #e2e8f0", minWidth: 300, outline: "none" }} />
          <select value={selectedRestaurant} onChange={e => setSelectedRestaurant(e.target.value)} style={{ padding: 12, borderRadius: 12, border: "1px solid #e2e8f0" }}>
            <option value="all">All restaurants</option>
            {restaurants.map(r => <option key={r._id} value={r._id}>{r.name}</option>)}
          </select>
        </div>
      </header>

      <main style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 340px", gap: 20 }}>
        <section>
          {visibleItems.length === 0 ? (
            <div style={{ background: "#fff", padding: 28, borderRadius: 12, textAlign: "center", boxShadow: "0 6px 18px rgba(2,6,23,0.06)" }}>
              No items found. Try clearing filters or seed the backend.
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16 }}>
              {visibleItems.map(item => (
                <div key={item.id} style={{ background: "#fff", borderRadius: 12, overflow: "hidden", boxShadow: "0 6px 18px rgba(2,6,23,0.06)" }}>
                  <div style={{ height: 160, overflow: "hidden" }}>
                    <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                  </div>
                  <div style={{ padding: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                      <div>
                        <h3 style={{ margin: 0 }}>{item.name}</h3>
                        <div style={{ color: "#64748b", fontSize: 13 }}>{item.desc}</div>
                        <div style={{ color: "#94a3b8", fontSize: 12, marginTop: 6 }}>{item.restaurantName}</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ color: "#ef4444", fontWeight: 700 }}>₹{item.price.toFixed(0)}</div>
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                      <button onClick={() => addToCart(item)} style={{ flex: 1, padding: "10px 12px", borderRadius: 8, background: "#f59e0b", border: "none", cursor: "pointer", fontWeight: 600 }}>
                        Add to cart
                      </button>
                      <button style={{ padding: "10px 12px", borderRadius: 8, border: "1px solid #e2e8f0", background: "#fff", cursor: "pointer" }}>
                        Quick view
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <aside>
          <div style={{ background: "#fff", borderRadius: 12, padding: 16, boxShadow: "0 6px 18px rgba(2,6,23,0.06)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <h4 style={{ margin: 0 }}>Your cart</h4>
              <div style={{ color: "#64748b" }}>{cart.reduce((s, c) => s + c.qty, 0)} items</div>
            </div>

            {cart.length === 0 ? (
              <div style={{ color: "#94a3b8", padding: "28px 0", textAlign: "center" }}>No items yet — add something tasty!</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {cart.map(it => (
                  <div key={it.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <img src={it.img} alt={it.name} style={{ width: 56, height: 56, objectFit: "cover", borderRadius: 8 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600 }}>{it.name}</div>
                      <div style={{ color: "#94a3b8", fontSize: 13 }}>₹{it.price.toFixed(0)} x {it.qty}</div>
                      <div style={{ marginTop: 6, display: "flex", gap: 8 }}>
                        <button onClick={() => changeQty(it.id, -1)} style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid #e2e8f0" }}>-</button>
                        <div style={{ padding: "6px 10px", borderRadius: 6, border: "1px solid #e2e8f0" }}>{it.qty}</div>
                        <button onClick={() => changeQty(it.id, +1)} style={{ padding: "6px 8px", borderRadius: 6, border: "1px solid #e2e8f0" }}>+</button>
                        <button onClick={() => removeFromCart(it.id)} style={{ marginLeft: "auto", color: "#ef4444", border: "none", background: "transparent", cursor: "pointer" }}>Remove</button>
                      </div>
                    </div>
                  </div>
                ))}

                <div style={{ borderTop: "1px solid #eef2f6", paddingTop: 10, marginTop: 6 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>Total <span>₹{total.toFixed(0)}</span></div>
                  <button style={{ marginTop: 10, width: "100%", padding: 12, borderRadius: 8, background: "#0ea5a4", color: "#fff", border: "none", cursor: "pointer" }}>
                    Checkout
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={{ marginTop: 12, color: "#64748b", fontSize: 13 }}>
            Tip: The UI falls back to sample items when backend data is unavailable. To use real data, seed your backend and set REACT_APP_API_URL.
          </div>
        </aside>
      </main>
    </div>
  );
}
