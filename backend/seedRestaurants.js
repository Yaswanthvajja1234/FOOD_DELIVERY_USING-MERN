// seedRestaurants.js
// Usage: node seedRestaurants.js
// Make sure you have mongoose installed and a running MongoDB instance.
// Set MONGO_URI environment variable or edit the MONGO_URI constant below.

const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/foodapp';

const RestaurantSchema = new mongoose.Schema({
  name: String,
  location: String,
  items: [
    {
      id: String,        // client-side id for menu item
      name: String,
      price: Number,     // rupees
      desc: String,
      img: String,
      category: String   // optional: Veg / Non-Veg / Dessert / IceCream / Fries / etc.
    }
  ]
});

const Restaurant = mongoose.model('Restaurant', RestaurantSchema);

const restaurants = [
  {
    _id: 'r1',
    name: 'Bella Pizza',
    location: 'Sector 1',
    items: [
      { id: 'r1_i1', name: 'Margherita Pizza', price: 199, desc: 'Tomato, mozzarella, basil.', img: 'https://images.unsplash.com/photo-1601924582975-9b9b0e7d1d0b?w=800&q=60', category: 'Veg' },
      { id: 'r1_i2', name: 'Pepperoni Pizza', price: 249, desc: 'Spicy pepperoni & cheese.', img: 'https://images.unsplash.com/photo-1548365328-9f6b2c6fc3b9?w=800&q=60', category: 'Non-Veg' },
      { id: 'r1_i3', name: 'Farmhouse Pizza', price: 269, desc: 'Veggies, cheese & herbs.', img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=60', category: 'Veg' },
      { id: 'r1_i4', name: 'BBQ Chicken Pizza', price: 299, desc: 'BBQ sauce, chicken & onions.', img: 'https://images.unsplash.com/photo-1606755962777-3b93f6d3b6eb?w=800&q=60', category: 'Non-Veg' },
      { id: 'r1_i5', name: 'Cheese Burst Pizza', price: 319, desc: 'Extra cheese, melty centre.', img: 'https://images.unsplash.com/photo-1541781774459-4c1b9a3d4b1c?w=800&q=60', category: 'Veg' },
      { id: 'r1_i6', name: 'Garlic Breadsticks', price: 89, desc: 'Buttery garlic sticks.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Veg' },
      { id: 'r1_i7', name: 'Peri Peri Wings', price: 229, desc: 'Spicy peri-peri chicken wings.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=60', category: 'Non-Veg' },
      { id: 'r1_i8', name: 'Stuffed Crust Pizza', price: 349, desc: 'Cheese stuffed crust.', img: 'https://images.unsplash.com/photo-1601924582975-9b9b0e7d1d0b?w=800&q=60', category: 'Veg' },
      { id: 'r1_i9', name: 'Italian Herb Pizza', price: 229, desc: 'Herb-infused tomato base.', img: 'https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=60', category: 'Veg' },
      { id: 'r1_i10', name: 'BBQ Paneer Pizza', price: 279, desc: 'Paneer & BBQ glaze.', img: 'https://images.unsplash.com/photo-1548365328-9f6b2c6fc3b9?w=800&q=60', category: 'Veg' }
    ]
  },

  {
    _id: 'r2',
    name: 'Noodle House',
    location: 'Sector 2',
    items: [
      { id: 'r2_i1', name: 'Spicy Ramen', price: 179, desc: 'Rich broth, chili oil, egg.', img: 'https://images.unsplash.com/photo-1543353071-087092ec393a?w=800&q=60', category: 'Non-Veg' },
      { id: 'r2_i2', name: 'Veg Chowmein', price: 139, desc: 'Stir-fried noodles & veggies.', img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=60', category: 'Veg' },
      { id: 'r2_i3', name: 'Chicken Schezwan', price: 189, desc: 'Spicy schezwan chicken noodles.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Non-Veg' },
      { id: 'r2_i4', name: 'Hakka Noodles', price: 149, desc: 'Classic Hakka style noodles.', img: 'https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?w=800&q=60', category: 'Veg' },
      { id: 'r2_i5', name: 'Manchurian Gravy (Veg)', price: 169, desc: 'Crispy veg balls in gravy.', img: 'https://images.unsplash.com/photo-1562967916-eb82221dfb36?w=800&q=60', category: 'Veg' },
      { id: 'r2_i6', name: 'Chicken Fried Rice', price: 159, desc: 'Wok fried rice with chicken.', img: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=60', category: 'Non-Veg' },
      { id: 'r2_i7', name: 'Veg Spring Rolls', price: 99, desc: 'Crispy veg rolls.', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=60', category: 'Veg' },
      { id: 'r2_i8', name: 'Schezwan Fried Rice', price: 159, desc: 'Spicy fried rice with schezwan sauce.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Veg' },
      { id: 'r2_i9', name: 'Seafood Noodles', price: 239, desc: 'Noodles with prawns & fish.', img: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&q=60', category: 'Non-Veg' },
      { id: 'r2_i10', name: 'Chili Garlic Noodles', price: 169, desc: 'Garlic & chili infused noodles.', img: 'https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?w=800&q=60', category: 'Veg' }
    ]
  },

  {
    _id: 'r3',
    name: 'Burger Point',
    location: 'Market Road',
    items: [
      { id: 'r3_i1', name: 'Classic Cheeseburger', price: 159, desc: 'Juicy patty, cheddar & sauce.', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=60', category: 'Non-Veg' },
      { id: 'r3_i2', name: 'Bacon Burger', price: 199, desc: 'Bacon strips & special sauce.', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=60', category: 'Non-Veg' },
      { id: 'r3_i3', name: 'Veggie Burger', price: 129, desc: 'Crispy veg patty & greens.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Veg' },
      { id: 'r3_i4', name: 'Double Patty Burger', price: 229, desc: 'Two patties for big appetite.', img: 'https://images.unsplash.com/photo-1606755962777-3b93f6d3b6eb?w=800&q=60', category: 'Non-Veg' },
      { id: 'r3_i5', name: 'Zinger Burger', price: 179, desc: 'Spicy fried chicken fillet.', img: 'https://images.unsplash.com/photo-1606755962777-3b93f6d3b6eb?w=800&q=60', category: 'Non-Veg' },
      { id: 'r3_i6', name: 'Paneer Burger', price: 149, desc: 'Tandoori paneer & chutney.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=60', category: 'Veg' },
      { id: 'r3_i7', name: 'BBQ Chicken Burger', price: 189, desc: 'Smoky BBQ chicken patty.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Non-Veg' },
      { id: 'r3_i8', name: 'Mushroom Swiss Burger', price: 179, desc: 'Sautéed mushrooms & swiss.', img: 'https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?w=800&q=60', category: 'Non-Veg' },
      { id: 'r3_i9', name: 'Aloo Tikki Burger', price: 119, desc: 'Crispy aloo tikki & chutney.', img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=60', category: 'Veg' },
      { id: 'r3_i10', name: 'Cheesy Jalapeno Burger', price: 189, desc: 'Spicy jalapeno & gooey cheese.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Non-Veg' }
    ]
  },

  {
    _id: 'r4',
    name: 'Sweets & Treats',
    location: 'Mall Avenue',
    items: [
      { id: 'r4_i1', name: 'Chocolate Brownie', price: 89, desc: 'Gooey chocolate center.', img: 'https://images.unsplash.com/photo-1599785209707-3f6b5a1f5f4d?w=800&q=60', category: 'Dessert' },
      { id: 'r4_i2', name: 'Vanilla Ice Cream', price: 59, desc: 'Classic vanilla scoop.', img: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=800&q=60', category: 'IceCream' },
      { id: 'r4_i3', name: 'Chocolate Ice Cream', price: 69, desc: 'Rich chocolate scoop.', img: 'https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?w=800&q=60', category: 'IceCream' },
      { id: 'r4_i4', name: 'Strawberry Shake', price: 99, desc: 'Fresh strawberry shake.', img: 'https://images.unsplash.com/photo-1484981184820-2e84ea0e2f89?w=800&q=60', category: 'Beverage' },
      { id: 'r4_i5', name: 'Gulab Jamun (2 pcs)', price: 79, desc: 'Warm syrupy dumplings.', img: 'https://images.unsplash.com/photo-1612874748592-3a9b7f6f3b41?w=800&q=60', category: 'Dessert' },
      { id: 'r4_i6', name: 'Brownie Sundae', price: 129, desc: 'Brownie with ice cream.', img: 'https://images.unsplash.com/photo-1599785209707-3f6b5a1f5f4d?w=800&q=60', category: 'Dessert' },
      { id: 'r4_i7', name: 'Black Forest Cake (slice)', price: 149, desc: 'Rich chocolate & cherries.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Cake' },
      { id: 'r4_i8', name: 'Cheesecake (slice)', price: 169, desc: 'Creamy classic cheesecake.', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=60', category: 'Cake' },
      { id: 'r4_i9', name: 'Kulfi Falooda', price: 119, desc: 'Traditional kulfi with falooda.', img: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=800&q=60', category: 'Dessert' },
      { id: 'r4_i10', name: 'Mango Ice Cream', price: 79, desc: 'Seasonal mango scoop.', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=60', category: 'IceCream' }
    ]
  },

  {
    _id: 'r5',
    name: 'Grill & Skewers',
    location: 'Food Park',
    items: [
      { id: 'r5_i1', name: 'Tandoori Chicken', price: 249, desc: 'Smoky marinated chicken.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=60', category: 'Non-Veg' },
      { id: 'r5_i2', name: 'Chicken Seekh Kebab', price: 199, desc: 'Minced spiced kebab.', img: 'https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?w=800&q=60', category: 'Non-Veg' },
      { id: 'r5_i3', name: 'Paneer Tikka', price: 179, desc: 'Marinated paneer cubes.', img: 'https://images.unsplash.com/photo-1594007654868-22b1a9d1a8a3?w=800&q=60', category: 'Veg' },
      { id: 'r5_i4', name: 'Fish Tikka', price: 229, desc: 'Spiced grilled fish.', img: 'https://images.unsplash.com/photo-1547752871-7f2b6b25d9c4?w=800&q=60', category: 'Non-Veg' },
      { id: 'r5_i5', name: 'Mutton Chops', price: 299, desc: 'Tender spiced chops.', img: 'https://images.unsplash.com/photo-1532634726-8b9fb99825b6?w=800&q=60', category: 'Non-Veg' },
      { id: 'r5_i6', name: 'Malai Tikka', price: 229, desc: 'Creamy marinated paneer.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Veg' },
      { id: 'r5_i7', name: 'Chicken Reshmi Kebab', price: 219, desc: 'Tender creamy kebab.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=60', category: 'Non-Veg' },
      { id: 'r5_i8', name: 'Grilled Prawns', price: 299, desc: 'Tiger prawns, char-grilled.', img: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&q=60', category: 'Non-Veg' },
      { id: 'r5_i9', name: 'Herb Roasted Chicken', price: 269, desc: 'Roasted half chicken.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=60', category: 'Non-Veg' },
      { id: 'r5_i10', name: 'Veg Seekh Kebab', price: 149, desc: 'Spiced veg kebab.', img: 'https://images.unsplash.com/photo-1594007654868-22b1a9d1a8a3?w=800&q=60', category: 'Veg' }
    ]
  },

  {
    _id: 'r6',
    name: 'Street Bites',
    location: 'Bazaar Lane',
    items: [
      { id: 'r6_i1', name: 'Veg Samosa (2 pcs)', price: 49, desc: 'Crispy pastry with spiced potato.', img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=60', category: 'Veg' },
      { id: 'r6_i2', name: 'Aloo Tikki', price: 69, desc: 'Potato patty with chutneys.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Veg' },
      { id: 'r6_i3', name: 'Chole Bhature', price: 139, desc: 'Spiced chickpeas & fried bread.', img: 'https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?w=800&q=60', category: 'Veg' },
      { id: 'r6_i4', name: 'Pav Bhaji', price: 129, desc: 'Buttery pav & spicy bhaji.', img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=60', category: 'Veg' },
      { id: 'r6_i5', name: 'Vada Pav', price: 59, desc: 'Mumbai''s famous spicy snack.', img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=60', category: 'Veg' },
      { id: 'r6_i6', name: 'Kathi Roll (Chicken)', price: 129, desc: 'Grilled chicken wrap.', img: 'https://images.unsplash.com/photo-1562967916-eb82221dfb36?w=800&q=60', category: 'Non-Veg' },
      { id: 'r6_i7', name: 'Momos (Veg)', price: 119, desc: 'Steam dumplings with chutney.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=60', category: 'Veg' },
      { id: 'r6_i8', name: 'Momos (Chicken)', price: 139, desc: 'Chicken dumplings & sauce.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=60', category: 'Non-Veg' },
      { id: 'r6_i9', name: 'Pani Puri (6 pcs)', price: 79, desc: 'Tangy & spicy golgappas.', img: 'https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?w=800&q=60', category: 'Veg' },
      { id: 'r6_i10', name: 'Dahi Vada', price: 89, desc: 'Soft vadas with yogurt & chutneys.', img: 'https://images.unsplash.com/photo-1612874748592-3a9b7f6f3b41?w=800&q=60', category: 'Veg' }
    ]
  },

  {
    _id: 'r7',
    name: 'Dessert Corner',
    location: 'Food Court',
    items: [
      { id: 'r7_i1', name: 'Black Forest Cake (slice)', price: 149, desc: 'Rich chocolate & cherries.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Cake' },
      { id: 'r7_i2', name: 'Red Velvet Cake (slice)', price: 159, desc: 'Cream cheese frosting.', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=60', category: 'Cake' },
      { id: 'r7_i3', name: 'Cheesecake (slice)', price: 169, desc: 'Creamy classic cheesecake.', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=60', category: 'Cake' },
      { id: 'r7_i4', name: 'Brownie', price: 89, desc: 'Warm fudgy brownie.', img: 'https://images.unsplash.com/photo-1599785209707-3f6b5a1f5f4d?w=800&q=60', category: 'Dessert' },
      { id: 'r7_i5', name: 'Tiramisu (slice)', price: 179, desc: 'Coffee flavored Italian dessert.', img: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&q=60', category: 'Dessert' },
      { id: 'r7_i6', name: 'Pancake Stack', price: 129, desc: 'Fluffy pancakes with syrup.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Dessert' },
      { id: 'r7_i7', name: 'Donuts (2 pcs)', price: 99, desc: 'Glazed donuts.', img: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800&q=60', category: 'Dessert' },
      { id: 'r7_i8', name: 'Fruit Tart', price: 129, desc: 'Seasonal fruit tart.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Dessert' },
      { id: 'r7_i9', name: 'Ice Cream Sundae', price: 119, desc: 'Multiple scoops with toppings.', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=60', category: 'IceCream' },
      { id: 'r7_i10', name: 'Cupcake (Chocolate)', price: 69, desc: 'Chocolate cupcake with frosting.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Dessert' }
    ]
  },

  {
    _id: 'r8',
    name: 'Fries & Sides',
    location: 'Corner Shop',
    items: [
      { id: 'r8_i1', name: 'Classic French Fries', price: 79, desc: 'Crispy salted fries.', img: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=60', category: 'Fries' },
      { id: 'r8_i2', name: 'Cheesy Fries', price: 119, desc: 'Loaded fries with cheese.', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=60', category: 'Fries' },
      { id: 'r8_i3', name: 'Masala Fries', price: 99, desc: 'Fries with Indian masala.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Fries' },
      { id: 'r8_i4', name: 'Peri Peri Fries', price: 109, desc: 'Spicy peri peri seasoning.', img: 'https://images.unsplash.com/photo-1604908177522-0b6a3d7f6b91?w=800&q=60', category: 'Fries' },
      { id: 'r8_i5', name: 'Garlic Parmesan Fries', price: 129, desc: 'Garlicky, cheesy fries.', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=60', category: 'Fries' },
      { id: 'r8_i6', name: 'Onion Rings', price: 89, desc: 'Crispy battered onion rings.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Fries' },
      { id: 'r8_i7', name: 'Loaded Nachos', price: 159, desc: 'Nachos with cheese & salsa.', img: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=800&q=60', category: 'Snacks' },
      { id: 'r8_i8', name: 'Chicken Nuggets (6 pcs)', price: 129, desc: 'Crispy nuggets.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=60', category: 'Non-Veg' },
      { id: 'r8_i9', name: 'Falafel Bites', price: 119, desc: 'Crispy chickpea balls.', img: 'https://images.unsplash.com/photo-1594007654868-22b1a9d1a8a3?w=800&q=60', category: 'Veg' },
      { id: 'r8_i10', name: 'Paneer Popcorn', price: 129, desc: 'Crispy paneer cubes.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Veg' }
    ]
  },

  {
    _id: 'r9',
    name: 'Global Eats',
    location: 'Town Square',
    items: [
      { id: 'r9_i1', name: 'Sushi Platter', price: 399, desc: 'Assorted sushi pieces.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=60', category: 'Non-Veg' },
      { id: 'r9_i2', name: 'Pad Thai', price: 229, desc: 'Thai rice noodles & peanuts.', img: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&q=60', category: 'Non-Veg' },
      { id: 'r9_i3', name: 'Butter Chicken', price: 249, desc: 'Creamy tomato chicken curry.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Non-Veg' },
      { id: 'r9_i4', name: 'Paneer Butter Masala', price: 199, desc: 'Creamy paneer curry.', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=60', category: 'Veg' },
      { id: 'r9_i5', name: 'Fish & Chips', price: 279, desc: 'Crispy fish with fries.', img: 'https://images.unsplash.com/photo-1547752871-7f2b6b25d9c4?w=800&q=60', category: 'Non-Veg' },
      { id: 'r9_i6', name: 'Beef Steak', price: 499, desc: 'Pan seared steak (if available).', img: 'https://images.unsplash.com/photo-1532634726-8b9fb99825b6?w=800&q=60', category: 'Non-Veg' },
      { id: 'r9_i7', name: 'Greek Salad', price: 149, desc: 'Fresh salad with feta.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Veg' },
      { id: 'r9_i8', name: 'Taco Trio', price: 199, desc: 'Three mini tacos assortment.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=60', category: 'Non-Veg' },
      { id: 'r9_i9', name: 'Risotto', price: 249, desc: 'Creamy mushroom risotto.', img: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800&q=60', category: 'Veg' },
      { id: 'r9_i10', name: 'Gnocchi', price: 229, desc: 'Potato dumplings in sauce.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=60', category: 'Veg' }
    ]
  },

  {
    _id: 'r10',
    name: 'Bakes & Rolls',
    location: 'High Street',
    items: [
      { id: 'r10_i1', name: 'Chicken Shawarma Roll', price: 159, desc: 'Middle-eastern marinated chicken.', img: 'https://images.unsplash.com/photo-1562967916-eb82221dfb36?w=800&q=60', category: 'Non-Veg' },
      { id: 'r10_i2', name: 'Paneer Wrap', price: 139, desc: 'Spiced paneer & salad.', img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=60', category: 'Veg' },
      { id: 'r10_i3', name: 'Egg Roll', price: 99, desc: 'Egg & veggies in roll.', img: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=60', category: 'Veg' },
      { id: 'r10_i4', name: 'Club Sandwich', price: 159, desc: 'Triple decker sandwich.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=60', category: 'Non-Veg' },
      { id: 'r10_i5', name: 'Garlic Bread', price: 79, desc: 'Buttery garlic slices.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Veg' },
      { id: 'r10_i6', name: 'Cheese Omelette', price: 119, desc: 'Fluffy omelette with cheese.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Non-Veg' },
      { id: 'r10_i7', name: 'Grilled Veg Sandwich', price: 129, desc: 'Grilled veggies & cheese.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=60', category: 'Veg' },
      { id: 'r10_i8', name: 'Pesto Panini', price: 179, desc: 'Pesto, mozzarella & tomato.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Veg' },
      { id: 'r10_i9', name: 'Tuna Melt', price: 169, desc: 'Tuna & cheese toasted.', img: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=60', category: 'Non-Veg' },
      { id: 'r10_i10', name: 'Herb Focaccia', price: 99, desc: 'Olive oil & herbs flatbread.', img: 'https://images.unsplash.com/photo-1542826438-0e3a0e4d3b4c?w=800&q=60', category: 'Veg' }
    ]
  }
];

// connect, clear existing restaurants collection, insert new documents
async function seed() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('Connected to MongoDB:', MONGO_URI);

    // delete existing restaurants collection (optional)
    await Restaurant.deleteMany({});
    console.log('Cleared existing restaurants');

    // insert
    const result = await Restaurant.insertMany(restaurants);
    console.log(`Inserted ${result.length} restaurants with approximate ${restaurants.length * 10} items total.`);

    // print brief summary
    result.forEach(r => {
      console.log(` - ${r.name} -> ${r.items.length} items`);
    });

    await mongoose.disconnect();
    console.log('Disconnected. Seeding complete.');
  } catch (err) {
    console.error('Seeding failed:', err);
    await mongoose.disconnect();
    process.exit(1);
  }
}

seed();
