```javascript
 const express = require("express");
 const cors = require("cors");
 const Facebook = require("facebook-dl");

 const app = express();
 // Render automatically provides the PORT environment variable
 const port = process.env.PORT || 3000;

 app.use(cors());
 app.use(express.json());

 app.get("/", (req, res) => {
     res.send("Server is running!");
 });

 app.post("/download", async (req, res) => {
     const { url } = req.body; 

     if (!url) {
         return res.status(400).json({ error: "Please provide a Facebook video URL." });
     }

     try {
         const videoInfo = await Facebook(url);
         res.json({
             title: videoInfo.title,
             thumbnail: videoInfo.thumbnail,
             formats: videoInfo.links
         });
     } catch (error) {
         console.error(error);
         res.status(500).json({ error: "Failed to fetch video details.", details: error.message });
     }
 });

 app.listen(port, () => {
     console.log(`Server is running on port ${port}`);
 });
 ```
