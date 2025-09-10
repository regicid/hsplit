import './App.css';
import Plot from 'react-plotly.js';
import { useState } from 'react';

function App() {
  const [authorId, setAuthorId] = useState('A5029120211');
  const [hIndexData, setHIndexData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setHIndexData(null);

    try {
      const response = await fetch(`/guni/h_split?author_id=${authorId}`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
      setHIndexData(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getPieChartData = () => {
    if (!hIndexData) return [];
    const { first, middle, last } = hIndexData;
    const total = first + middle + last;
    if (total === 0) {
      return [{
        values: [1, 1, 1],
        labels: ['1st author', 'Middle author', 'Last author'],
        type: 'pie',
        hole: .4,
        marker: {
          colors: ['#ff6384', '#36a2eb', '#ffce56']
        }
      }];
    }
    return [{
      values: [first, middle, last],
      labels: ['1st author', 'Middle author', 'Last author'],
      type: 'pie',
      hole: .4,
      marker: {
        colors: ['#ff6384', '#36a2eb', '#ffce56']
      }
    }];
  };

  const pieChartLayout = {
    showlegend: true,
    width: 400,
    height: 400,
    margin: { l: 50, r: 50, t: 50, b: 50 },
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>hsplit</h1>
      </header>
      <div className="main-container">
        <div className="side-panel">
          <h2>h-index</h2>
          {hIndexData && (
            <div className="h-index-values">
              <div className="h-index-value">
                <span>Total h-index:</span>
                <span>{hIndexData.overall}</span>
              </div>
              <div className="h-index-value">
                <span>1st author:</span>
                <span>{hIndexData.first}</span>
              </div>
              <div className="h-index-value">
                <span>Middle author:</span>
                <span>{hIndexData.middle}</span>
              </div>
              <div className="h-index-value">
                <span>Last author:</span>
                <span>{hIndexData.last}</span>
              </div>
            </div>
          )}
        </div>
        <main>
          <form className="form-container" onSubmit={fetchData}>
            <label htmlFor="openAlexId">OpenAlex ID</label>
            <input
              type="text"
              id="openAlexId"
              name="openAlexId"
              value={authorId}
              onChange={(e) => setAuthorId(e.target.value)}
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Loading...' : 'Search'}
            </button>
          </form>
          {error && <div className="error-message">Error: {error}</div>}
          <div className="pie-chart-container">
            {hIndexData ? (
              <Plot
                data={getPieChartData()}
                layout={pieChartLayout}
              />
            ) : (
              <div className="pie-chart-placeholder">
                Enter an OpenAlex ID and click Search to see the chart.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;