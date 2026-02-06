const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Sample data
const appliances = [
    { id: 1, name: "Air Conditioner", power: 1500, icon: "❄️" },
    { id: 2, name: "Ceiling Fan", power: 75, icon: "🌀" },
    { id: 3, name: "Refrigerator", power: 200, icon: "🧊" },
    { id: 4, name: "LED Bulb", power: 9, icon: "💡" },
    { id: 5, name: "Television", power: 120, icon: "📺" },
    { id: 6, name: "Computer", power: 200, icon: "💻" }
];

let calculations = [];

// API Endpoints
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

app.get('/api/appliances', (req, res) => {
    res.json({ success: true, data: appliances });
});

app.post('/api/calculate', (req, res) => {
    try {
        const { units, rate } = req.body;
        
        // Simple calculation
        const currentBill = units * rate;
        const savings = currentBill * 0.25;
        const newBill = currentBill - savings;
        const co2Reduction = (savings / rate) * 0.85;
        const treesEquivalent = co2Reduction / 21;

        const result = {
            currentBill: {
                units: parseFloat(units),
                rate: parseFloat(rate),
                total: parseFloat(currentBill.toFixed(2))
            },
            savings: {
                monthly: parseFloat(savings.toFixed(2)),
                percentage: 25,
                newBill: parseFloat(newBill.toFixed(2))
            },
            environmental: {
                co2Reduction: parseFloat(co2Reduction.toFixed(2)),
                treesEquivalent: parseFloat(treesEquivalent.toFixed(2))
            },
            recommendations: [
                {
                    title: "Optimize AC Usage",
                    description: "Set temperature to 24°C instead of 18°C",
                    savings: currentBill * 0.15,
                    difficulty: "medium",
                    priority: 1
                },
                {
                    title: "Switch to LED Lights",
                    description: "Replace all tube lights with LED bulbs",
                    savings: currentBill * 0.08,
                    difficulty: "easy",
                    priority: 2
                }
            ]
        };

        // Save to memory
        calculations.push({
            id: Date.now(),
            ...req.body,
            result,
            timestamp: new Date().toISOString()
        });

        res.json({ 
            success: true, 
            data: result,
            message: "Calculation successful" 
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            error: "Calculation failed",
            message: error.message 
        });
    }
});

app.get('/api/history', (req, res) => {
    res.json({ 
        success: true, 
        data: calculations.slice(-10).reverse(),
        count: calculations.length 
    });
});

app.listen(PORT, () => {
    console.log(`✅ Backend server running on http://localhost:${PORT}`);
    console.log(`📊 API Endpoints:`);
    console.log(`   GET  http://localhost:${PORT}/api/health`);
    console.log(`   GET  http://localhost:${PORT}/api/appliances`);
    console.log(`   POST http://localhost:${PORT}/api/calculate`);
    console.log(`   GET  http://localhost:${PORT}/api/history`);
});