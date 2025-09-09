const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Define a simple route
app.get('/', (req, res) => {
  res.send('Hello, world!');
});

// Example POST route
app.post('/api/data', (req, res) => {
  const data = req.body;
  res.json({ message: 'Data received!', data });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
{
    "Products":[
        {id: 12, names:"Lenovo Legion 10", category:"Electronics",price: "65,000.00", quantity: "120", seller: "JD Shop"},
        {id: 14, names:"Iphone 15 Pro", category:"Electronics", price:"78,999.00", quantity:"87",seller: "DC Electronics"},
        {id: 29, names:"Kiowa Rice Cooker", category:"Home Appliances", price:"450.00", quantity:"45",seller: "Aj Store"},
        {id: 70, names:"JBL Speaker", category:"Electronics", price:"10,000.00", quantity:"70",seller: "Aj Store"},
        {id: 24, names:"Standard Iron", category:"Home & Appliances", price:"185.00", quantity:"28",seller: "XYZ Shop"},
        {id: 30, names:"Conxia Smart TV", category:"Electronics", price:"25,000.00", quantity:"50",seller: "JD Shop"},
        {id: 16, names:"Johnson Baby Bath Soap", category:"Skin care", price:"75.00", quantity:"8728",seller: "Aj Store"},
        {id: 59, names:"Poco F6 Pro", category:"Electronics", price:"20,500.00", quantity:"50",seller: "DC Electronics"},
        {id: 31, names:"bench Polo shirt", category:"Mens Wear", price:"789.99", quantity:"100",seller: "Bench Official"},
    ]

}
//get the name of api author
app.get("/api/developer" , (req, res)=> {res.json ({ Developer: "Reselyn EStorba Fideles"});
});
//get the list of all products
app.get("/api/products" , (req, res)=> {res.json ({ products})});

//Get the list of all products under the Electronics Category
app.get("/api/products/Electronics" , (req, res)=> {const electronics = products.filter(p=> p.category=== "Electronics");
     res.json(electronics)});

//Get a specific products with the given products ID
app.get("/api/product/:id" , (req, res)=> {const id = parseInt(req.params.id)};{const product = products.find(p=> p.id===id)};
if (!product) return
res.status(404).json({error:"product not found"});
res.json);

//add a products on the list
app.get("api/products/add", (req,res)=>{const newproducts= req.body; newproducts.id= Date.now();
    products.push(newProducts)
})
