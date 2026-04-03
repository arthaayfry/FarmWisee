
import express from 'express';
import cors from 'cors';
import multer from 'multer';

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Multer setup for file uploads (soils file) using memory storage
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Mock data generator helper
const generateRecommendation = (lat, lon, weatherData) => {
  // Simple logic to vary recommendation based on coordinates or random factor
  const crops = ['Wheat', 'Corn', 'Rice', 'Soybean', 'Barley'];
  const fertilizers = ['Nitrogen-Phosphorus', 'Urea', 'DAP', 'Potash', 'Compost'];
  
  // Deterministic "random" based on coords for consistency
  const seed = (parseFloat(lat) || 0) + (parseFloat(lon) || 0);
  const cropIndex = Math.floor(Math.abs(Math.sin(seed) * 100)) % crops.length;
  const fertilizerIndex = Math.floor(Math.abs(Math.cos(seed) * 100)) % fertilizers.length;

  return {
    crop: crops[cropIndex],
    fertilizer: fertilizers[fertilizerIndex],
    expectedIncome: Math.floor(20000 + Math.random() * 30000), // Random income between 20k and 50k
    weatherAdvisory: weatherData && weatherData.current ? 
      [`Current conditions satisfy requirements.`] : 
      ["Weather looks favorable for planting.", "Soil moisture levels are optimal."],
    date: new Date().toISOString().split('T')[0]
  };
};

// API Routes
app.post('/api/recommend', upload.single('file'), (req, res) => {
  try {
    const { lat, lon, weatherData: weatherDataString } = req.body;
    let weatherData = {};
    
    try {
        weatherData = weatherDataString ? JSON.parse(weatherDataString) : {};
    } catch (e) {
        console.error("Error parsing weather data", e);
    }
    
    // Log for debugging
    console.log(`Received recommendation request for: Lat ${lat}, Lon ${lon}`);
    if (req.file) {
      console.log(`Received soil file: ${req.file.originalname} (${req.file.size} bytes)`);
    }

    const recommendation = generateRecommendation(lat, lon, weatherData);
    
    // Simulate processing delay
    setTimeout(() => {
         res.json(recommendation);
    }, 1500);

  } catch (error) {
    console.error('Error processing recommendation:', error);
    res.status(500).json({ message: 'Internal server error processing recommendation' });
  }
});

app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
});

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
