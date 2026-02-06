import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [units, setUnits] = useState('');
  const [rate, setRate] = useState('8');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [appliances, setAppliances] = useState([]);

  useEffect(() => {
    fetchAppliances();
  }, []);

  const fetchAppliances = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/appliances');
      const data = await response.json();
      if (data.success) {
        setAppliances(data.data);
      }
    } catch (error) {
      console.error('Error fetching appliances:', error);
    }
  };

  const calculateBill = async (e) => {
    e.preventDefault();
    if (!units || !rate) {
      alert('Please enter units and rate');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ units, rate })
      });
      
      const data = await response.json();
      if (data.success) {
        setResult(data.data);
      } else {
        alert('Calculation failed');
      }
    } catch (error) {
      alert('Error calculating bill');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>Green Resource Optimization Platform</h1>
        <p> ⚡Electricity Bill Optimizer - Reduce Your Electricity Bill</p>
      </header>

      <main className="container">
        {/* Calculator Section */}
        <div className="calculator-card">
          <h2>Bill Calculator</h2>
          <form onSubmit={calculateBill}>
            <div className="input-group">
              <label>Monthly Units (kWh)</label>
              <input
                type="number"
                value={units}
                onChange={(e) => setUnits(e.target.value)}
                placeholder="e.g., 300"
                required
              />
            </div>

            <div className="input-group">
              <label>Rate per Unit (₹)</label>
              <input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                step="0.1"
                required
              />
            </div>

            <div className="input-group">
              <label>Select Appliances</label>
              <div className="appliances-grid">
                {appliances.map(app => (
                  <div key={app.id} className="appliance-item">
                    <span>{app.icon}</span>
                    <span>{app.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <button type="submit" disabled={loading} className="calculate-btn">
              {loading ? 'Calculating...' : 'Calculate Savings'}
            </button>
          </form>
        </div>

        {/* Results Section */}
        {result && (
          <div className="results-section">
            <div className="results-card">
              <h2>Analysis Results</h2>
              
              <div className="results-grid">
                <div className="result-item">
                  <h3>Current Bill</h3>
                  <p className="amount">₹{result.currentBill.total}</p>
                  <p>{result.currentBill.units} units × ₹{result.currentBill.rate}/unit</p>
                </div>

                <div className="result-item savings">
                  <h3>Monthly Savings</h3>
                  <p className="amount">₹{result.savings.monthly}</p>
                  <p>{result.savings.percentage}% reduction</p>
                </div>

                <div className="result-item">
                  <h3>New Bill</h3>
                  <p className="amount">₹{result.savings.newBill}</p>
                  <p>After implementing suggestions</p>
                </div>
              </div>

              {/* Environmental Impact */}
              <div className="environment-card">
                <h3>🌱 Environmental Impact</h3>
                <p>CO₂ Reduction: {result.environmental.co2Reduction} kg/month</p>
                <p>Equivalent to {result.environmental.treesEquivalent} trees planted</p>
              </div>

              {/* Recommendations */}
              <div className="recommendations">
                <h3>💡 Recommendations</h3>
                {result.recommendations.map((rec, index) => (
                  <div key={index} className="recommendation">
                    <h4>{rec.title}</h4>
                    <p>{rec.description}</p>
                    <p className="savings">Save ₹{rec.savings.toFixed(2)}/month</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="info-card">
          <h3>📊 How It Works</h3>
          <p>1. Enter your monthly electricity consumption</p>
          <p>2. Enter your electricity rate per unit</p>
          <p>3. Get personalized savings recommendations</p>
          <p>4. Reduce your bill by up to 25%</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Green Resource Optimization Platform- Electricity Bill Optimizer</p>
        <p>© {new Date().getFullYear()} - Made with ❤️ for academic purposes</p>
      </footer>
    </div>
  );
}

export default App;