// backend/seed.js
// Run: node seed.js
const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');

const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/food_delivery';

const data = [
  {
    "name":"Spice Villa",
    "description":"Authentic Indian curries and biryanis",
    "address":"MG Road",
    "location":[77.5946,12.9716],
    "menu":[
      {"name":"Veg Biryani","price":160,"description":"Fragrant veg biryani","category":"veg"},
      {"name":"Chicken Biryani","price":220,"description":"Hyderabadi style","category":"nonveg"},
      {"name":"Paneer Butter Masala","price":180,"category":"veg"},
      {"name":"Gulab Jamun (2 pcs)","price":50,"category":"dessert"}
    ]
  },
  {
    "name":"Pasta Punto",
    "description":"Italian pastas and pizzas",
    "address":"Brigade Road",
    "location":[77.5950,12.9721],
    "menu":[
      {"name":"Margherita Pizza","price":240,"category":"veg"},
      {"name":"Pepperoni Pizza","price":320,"category":"nonveg"},
      {"name":"Penne Arrabiata","price":200,"category":"veg"},
      {"name":"Tiramisu","price":150,"category":"dessert"}
    ]
  },
  {
    "name":"Burger Hub",
    "description":"Burgers, fries & shakes",
    "address":"Koramangala",
    "location":[77.6412,12.9352],
    "menu":[
      {"name":"Classic Beef Burger","price":220,"category":"nonveg"},
      {"name":"Veggie Burger","price":160,"category":"veg"},
      {"name":"Cheese Fries","price":120,"category":"veg"},
      {"name":"Chocolate Shake","price":140,"category":"dessert"}
    ]
  },
  {
    "name":"Sushi House",
    "description":"Fresh sushi and rolls",
    "address":"Indiranagar",
    "location":[77.6413,12.9718],
    "menu":[
      {"name":"California Roll","price":280,"category":"nonveg"},
      {"name":"Veg Sushi Platter","price":260,"category":"veg"},
      {"name":"Miso Soup","price":80,"category":"veg"}
    ]
  },
  {
    "name":"Biryani King",
    "description":"Royal biryanis",
    "address":"Jayanagar",
    "location":[77.5734,12.9360],
    "menu":[
      {"name":"Hyderabadi Mutton Biryani","price":360,"category":"nonveg"},
      {"name":"Veg Biryani Special","price":180,"category":"veg"}
    ]
  },
  {
    "name":"Taco Fiesta",
    "description":"Mexican tacos and bowls",
    "address":"Whitefield",
    "location":[77.6972,12.9699],
    "menu":[
      {"name":"Beef Taco (3)","price":240,"category":"nonveg"},
      {"name":"Veg Taco (3)","price":200,"category":"veg"},
      {"name":"Churros","price":110,"category":"dessert"}
    ]
  },
  {
    "name":"Green Salads",
    "description":"Healthy bowls and salads",
    "address":"HSR",
    "location":[77.6224,12.9121],
    "menu":[
      {"name":"Quinoa Salad","price":220,"category":"veg"},
      {"name":"Grilled Chicken Bowl","price":260,"category":"nonveg"},
      {"name":"Smoothie Bowl","price":200,"category":"dessert"}
    ]
  },
  {
    "name":"Kebab Corner",
    "description":"Kebabs and naans",
    "address":"Basavanagudi",
    "location":[77.5646,12.9350],
    "menu":[
      {"name":"Seekh Kebab","price":220,"category":"nonveg"},
      {"name":"Paneer Tikka","price":180,"category":"veg"},
      {"name":"Butter Naan","price":30,"category":"veg"}
    ]
  },
  {
    "name":"Noodles & Co",
    "description":"Chinese delights",
    "address":"MG Road",
    "location":[77.5946,12.9718],
    "menu":[
      {"name":"Hakka Noodles","price":140,"category":"veg"},
      {"name":"Chilli Chicken","price":220,"category":"nonveg"},
      {"name":"Veg Manchurian","price":160,"category":"veg"}
    ]
  },
  {
    "name":"Mediterraneo",
    "description":"Wraps and bowls",
    "address":"Lavelle Road",
    "location":[77.5940,12.9710],
    "menu":[
      {"name":"Falafel Wrap","price":170,"category":"veg"},
      {"name":"Chicken Shawarma","price":200,"category":"nonveg"}
    ]
  },
  {
    "name":"Dessert Point",
    "description":"Cakes and icecreams",
    "address":"Church Street",
    "location":[77.5970,12.9725],
    "menu":[
      {"name":"Chocolate Brownie","price":120,"category":"dessert"},
      {"name":"Vanilla Ice Cream (2 scoops)","price":90,"category":"icecream"},
      {"name":"Strawberry Cheesecake","price":180,"category":"dessert"}
    ]
  },
  {
    "name":"South Spice",
    "description":"South Indian classics",
    "address":"Banashankari",
    "location":[77.5465,12.9225],
    "menu":[
      {"name":"Masala Dosa","price":90,"category":"veg"},
      {"name":"Chettinad Chicken","price":240,"category":"nonveg"}
    ]
  },
  {
    "name":"Fine Dine",
    "description":"Continental fine dining",
    "address":"Residency Road",
    "location":[77.5965,12.9710],
    "menu":[
      {"name":"Grilled Salmon","price":480,"category":"nonveg"},
      {"name":"Caesar Salad","price":220,"category":"veg"}
    ]
  },
  {
    "name":"Cafe Delight",
    "description":"Coffee and snacks",
    "address":"J.P. Nagar",
    "location":[77.5623,12.9141],
    "menu":[
      {"name":"Cappuccino","price":120,"category":"veg"},
      {"name":"Blueberry Muffin","price":80,"category":"dessert"}
    ]
  },
  {
    "name":"Pizza Plaza",
    "description":"Stone-baked pizzas",
    "address":"Electronic City",
    "location":[77.6426,12.9346],
    "menu":[
      {"name":"Veg Supreme Pizza","price":320,"category":"veg"},
      {"name":"BBQ Chicken Pizza","price":380,"category":"nonveg"}
    ]
  },
  {
    "name":"Seafood Shack",
    "description":"Seafood specials",
    "address":"Marina",
    "location":[77.5678,12.9876],
    "menu":[
      {"name":"Butter Garlic Prawns","price":420,"category":"nonveg"},
      {"name":"Grilled Fish","price":360,"category":"nonveg"}
    ]
  },
  {
    "name":"Street Bites",
    "description":"Quick street food",
    "address":"Commercial Street",
    "location":[77.5960,12.9712],
    "menu":[
      {"name":"Pav Bhaji","price":90,"category":"veg"},
      {"name":"Chicken 65","price":160,"category":"nonveg"}
    ]
  },
  {
    "name":"Ice Cream World",
    "description":"Premium ice creams and sundaes",
    "address":"Forum",
    "location":[77.5900,12.9750],
    "menu":[
      {"name":"Belgian Chocolate Sundae","price":220,"category":"icecream"},
      {"name":"Mango Kulfi","price":120,"category":"icecream"}
    ]
  },
  {
    "name":"Vegan Vibes",
    "description":"100% vegan menu",
    "address":"Indira Nagar",
    "location":[77.6410,12.9715],
    "menu":[
      {"name":"Vegan Burger","price":180,"category":"veg"},
      {"name":"Vegan Bowl","price":210,"category":"veg"}
    ]
  },
  {
    "name":"Wrap & Roll",
    "description":"Wraps, rolls and sides",
    "address":"Koramangala",
    "location":[77.6420,12.9350],
    "menu":[
      {"name":"Chicken Kathi Roll","price":140,"category":"nonveg"},
      {"name":"Paneer Kathi Roll","price":130,"category":"veg"}
    ]
  }
];

mongoose.connect(MONGO).then(async ()=>{
  console.log('connected to', MONGO);
  await Restaurant.deleteMany({});
  for(const r of data){
    const doc = new Restaurant({
      name: r.name,
      description: r.description,
      address: r.address,
      location: { coordinates: r.location },
      menu: r.menu
    });
    await doc.save();
    console.log('saved', r.name);
  }
  console.log('All restaurants seeded: count=', data.length);
  process.exit(0);
}).catch(err=>{ console.error(err); process.exit(1); });
