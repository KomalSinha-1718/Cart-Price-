const express = require('express');
const app = express();
app.use(express.json());

app.post('/cart/total', (req, res) => {
  const items = req.body.items;
  if (!Array.isArray(items)) return res.status(400).json({ error: 'items array required' });
  let total = 0;
  for (const it of items) {
    const price = Number(it.price);
    const qty = Number(it.qty);
    if (isNaN(price) || isNaN(qty)) return res.status(400).json({ error: 'numeric price and qty required for each item' });
    total += price * qty;
  }
  res.json({ total });
});

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log('Cart API running on', PORT));
