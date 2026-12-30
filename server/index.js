const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const providers = [
  { id: 1, name: "Anu Electricals", category: "Electrician", city: "Kerala", rating: 4.5 },
  { id: 2, name: "QuickFix Plumbing", category: "Plumber", city: "Mumbai", rating: 4.2 },
  { id: 3, name: "CleanNest", category: "Cleaning", city: "Chennai", rating: 4.7 },
  { id: 4, name: "WoodCraft", category: "Carpenter", city: "Delhi", rating: 4.0 },
  { id: 5, name: "BrightSpark", category: "Electrician", city: "Kerala", rating: 4.3 },
  { id: 6, name: "FlowRight", category: "Plumber", city: "Delhi", rating: 3.9 },
  { id: 7, name: "Sparkle Homes", category: "Cleaning", city: "Gujarat", rating: 4.6 },
  { id: 8, name: "Timber Works", category: "Carpenter", city: "Goa", rating: 4.1 },
  { id: 9, name: "ColourPro", category: "Painter", city: "Chennai", rating: 4.4 },
  { id: 10, name: "WallArt", category: "Painter", city: "Mumbai", rating: 4.8 },
];

app.get("/", (req,res) => {
    res.send("API is working")
});

app.get("/providers", (req, res) => {
  res.json(providers);
});

app.listen(5000, () => console.log("Running on http://localhost:5000"));