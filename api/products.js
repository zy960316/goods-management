// api/products.js
export default function handler(req, res) {
  // 设置响应头（允许跨域，方便调试）
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Content-Type', 'application/json');

  // 模拟商品数据（你可以替换成从数据库读取）
  const products = [
    { id: 1, name: "iPhone 15", price: 5999, image: "https://cdn.jsdelivr.net/gh/yourname/images/iphone.jpg" },
    { id: 2, name: "MacBook Air", price: 8999, image: "https://cdn.jsdelivr.net/gh/yourname/images/macbook.jpg" },
    { id: 3, name: "AirPods Pro", price: 1899, image: "https://cdn.jsdelivr.net/gh/yourname/images/airpods.jpg" }
  ];

  // 返回 JSON
  res.status(200).json(products);
}