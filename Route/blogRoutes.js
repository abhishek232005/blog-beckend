const express = require("express");
const { generateBlog } = require("../controllers/blogcontroller");


const router = express.Router();

// POST /api/generate-blog
router.post("/generate-blog", generateBlog);

module.exports = router;
