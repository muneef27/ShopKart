import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors()); app.use(express.json());

let products = [
  { _id: "1", name: "Shoes", price: 5000, oldPrice: 8000, category: "Shoes", rating: 4.8, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", description: "Premium running shoes" },
  { _id: "2", name: "Watch", price: 3000, oldPrice: 5500, category: "Watches", rating: 4.9, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", description: "Classic premium watch" }
];

app.get('/', (req,res)=>res.send('ShopKart Backend + CORS Running'));
// READ ALL
app.get('/api/products', (req,res)=>res.json(products));
// READ ONE
app.get('/api/products/:id', (req,res)=>{
  const p = products.find(x=>x._id===req.params.id);
  if(!p) return res.status(404).json({message:"Product not found"});
  res.json(p);
});
// CREATE
app.post('/api/products', (req,res)=>{ const n={_id:Date.now().toString(),...req.body}; products.push(n); res.status(201).json(n); });
// UPDATE
app.put('/api/products/:id', (req,res)=>{
  const i = products.findIndex(p=>p._id===req.params.id);
  if(i===-1) return res.status(404).json({message:"Product not found"});
  products[i]={...products[i],...req.body}; res.json(products[i]);
});
// DELETE
app.delete('/api/products/:id', (req,res)=>{ products=products.filter(p=>p._id!==req.params.id); res.json({message:"Deleted"}); });

app.listen(5000, ()=>console.log("Backend running on http://localhost:5000"));
