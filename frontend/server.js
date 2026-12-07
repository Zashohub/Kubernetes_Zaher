const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Use Docker Compose service hostname 'backend' with localhost fallback
const BACKEND_URL = process.env.BACKEND_URL || 'http://backend:5000/submit';

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head><meta charset="UTF-8"><title>Docker Full-Stack Form</title></head>
    <body style="font-family: Arial, sans-serif; margin: 40px;">
      <h2>User Registration Form (Node.js & Express Frontend)</h2>
      <form method="POST" action="/submit-form" style="max-width: 400px;">
        <label>Full Name:</label><br>
        <input type="text" name="name" required style="width: 100%; padding: 8px; margin: 6px 0 14px 0;"><br>
        <label>Email Address:</label><br>
        <input type="email" name="email" required style="width: 100%; padding: 8px; margin: 6px 0 14px 0;"><br>
        <label>Role:</label><br>
        <input type="text" name="role" required style="width: 100%; padding: 8px; margin: 6px 0 14px 0;"><br>
        <button type="submit" style="padding: 10px 20px; background-color: #1e3a8a; color: white; border: none; border-radius: 4px; cursor: pointer;">
          Submit to Flask Backend
        </button>
      </form>
    </body>
    </html>
  `);
});

app.post('/submit-form', async (req, res) => {
  try {
    const response = await axios.post(BACKEND_URL, req.body);
    res.send(`
      <body style="font-family: Arial, sans-serif; margin: 40px;">
        <div style="color: #166534; background-color: #dcfce7; padding: 20px; border: 1px solid #4ade80; border-radius: 6px; max-width: 450px;">
          <h2>${response.data.message}</h2>
          <p><strong>Submitted Data:</strong> ${JSON.stringify(response.data.data)}</p>
          <a href="/">&larr; Go back to form</a>
        </div>
      </body>
    `);
  } catch (error) {
    res.status(500).send(`
      <body style="font-family: Arial, sans-serif; margin: 40px;">
        <div style="color: #b91c1c; background-color: #fee2e2; padding: 20px; border: 1px solid #f87171; border-radius: 6px; max-width: 450px;">
          <h2>Error communicating with Flask Backend</h2>
          <p>${error.message}</p>
          <a href="/">&larr; Try again</a>
        </div>
      </body>
    `);
  }
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Express Frontend running on port 3000');
});
