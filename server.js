const express = require('express')
require('../Backend/db/mongoose')
const app = express()
const cors = require("cors");
const port = 5000
const router = require('../Backend/Route/userRoutes')
const generateBlog = require('../Backend/Route/blogRoutes')

// Middleware
app.use(express.json()); 


app.use(
    cors({
      origin: 'http://localhost:3000',
    })
  );

app.use('/api',router)
app.use('/api',generateBlog)

// Basic Route
app.get("/", (req, res) => {
    res.send("Server is running...");
  });

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });