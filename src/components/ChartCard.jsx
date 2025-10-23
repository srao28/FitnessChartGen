import { useState, useMemo } from 'react';
import Plot from 'react-plotly.js';

const ChartCard = ({ 
  title, 
  data, 
  chartType = 'bar', 
  xAxis, 
  yAxis, 
  colorBy, 
  isDark = false,
  className = '' 
}) => {
  const [currentChartType, setCurrentChartType] = useState(chartType);

  // Chart type options
  const chartTypes = [
    { value: 'bar', label: 'Bar Chart' },
    { value: 'line', label: 'Line Chart' },
    { value: 'scatter', label: 'Scatter Plot' },
    { value: 'pie', label: 'Pie Chart' },
    { value: 'histogram', label: 'Histogram' }
  ];

  // Process data for visualization
  const processedData = useMemo(() => {
    if (!data || data.length === 0) return [];

    // Group data based on chart type and available dimensions
    let chartData = [];

    if (currentChartType === 'pie') {
      // For pie charts, group by the first categorical variable
      const category = colorBy || xAxis;
      const grouped = data.reduce((acc, row) => {
        const key = row[category] || 'Unknown';
        acc[key] = (acc[key] || 0) + (row[yAxis] || 1);
        return acc;
      }, {});

      chartData = [{
        type: 'pie',
        labels: Object.keys(grouped),
        values: Object.values(grouped),
        textinfo: 'label+percent',
        textposition: 'auto',
        marker: {
          colors: isDark 
            ? ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#06B6D4', '#84CC16', '#F97316']
            : ['#1E40AF', '#047857', '#D97706', '#DC2626', '#7C3AED', '#0891B2', '#65A30D', '#EA580C']
        },
        hovertemplate: '<b>%{label}</b><br>Count: %{value}<br>Percentage: %{percent}<extra></extra>'
      }];
    } else if (currentChartType === 'histogram') {
      // For histograms, show distribution of numeric values
      const values = data.map(row => row[yAxis]).filter(val => val != null && !isNaN(val));
      
      chartData = [{
        type: 'histogram',
        x: values,
        nbinsx: 20,
        marker: {
          color: isDark ? '#3B82F6' : '#1E40AF',
          opacity: 0.7
        },
        hovertemplate: '<b>Range:</b> %{x}<br><b>Count:</b> %{y}<extra></extra>'
      }];
    } else {
      // For bar, line, and scatter charts
      const grouped = data.reduce((acc, row) => {
        const xValue = row[xAxis] || 'Unknown';
        const yValue = row[yAxis] || 0;
        
        if (!acc[xValue]) {
          acc[xValue] = [];
        }
        acc[xValue].push(yValue);
        return acc;
      }, {});

      const xValues = Object.keys(grouped);
      const yValues = xValues.map(x => {
        const values = grouped[x];
        return values.reduce((sum, val) => sum + val, 0) / values.length; // Average
      });

      if (currentChartType === 'scatter') {
        // For scatter plots, show individual data points
        const scatterData = data.map(row => ({
          x: row[xAxis],
          y: row[yAxis],
          color: colorBy ? row[colorBy] : undefined,
          text: `${xAxis}: ${row[xAxis]}<br>${yAxis}: ${row[yAxis]}${colorBy ? `<br>${colorBy}: ${row[colorBy]}` : ''}`,
          customdata: row
        }));

        if (colorBy) {
          // Group by color variable
          const colorGroups = scatterData.reduce((acc, point) => {
            const colorValue = point.color || 'Unknown';
            if (!acc[colorValue]) acc[colorValue] = [];
            acc[colorValue].push(point);
            return acc;
          }, {});

          chartData = Object.entries(colorGroups).map(([colorValue, points]) => ({
            type: 'scatter',
            mode: 'markers',
            name: colorValue,
            x: points.map(p => p.x),
            y: points.map(p => p.y),
            text: points.map(p => p.text),
            hovertemplate: '%{text}<extra></extra>',
            marker: {
              size: 8,
              opacity: 0.7
            }
          }));
        } else {
          chartData = [{
            type: 'scatter',
            mode: 'markers',
            x: scatterData.map(p => p.x),
            y: scatterData.map(p => p.y),
            text: scatterData.map(p => p.text),
            hovertemplate: '%{text}<extra></extra>',
            marker: {
              color: isDark ? '#3B82F6' : '#1E40AF',
              size: 8,
              opacity: 0.7
            }
          }];
        }
      } else {
        // Bar and line charts
        chartData = [{
          type: currentChartType,
          x: xValues,
          y: yValues,
          text: yValues.map(val => val.toFixed(2)),
          textposition: currentChartType === 'bar' ? 'auto' : 'none',
          hovertemplate: `<b>%{x}</b><br>${yAxis}: %{y:.2f}<extra></extra>`,
          marker: {
            color: isDark ? '#3B82F6' : '#1E40AF',
            opacity: 0.8
          },
          line: currentChartType === 'line' ? {
            width: 3
          } : undefined
        }];
      }
    }

    return chartData;
  }, [data, currentChartType, xAxis, yAxis, colorBy, isDark]);

  // Layout configuration
  const layout = useMemo(() => ({
    title: {
      text: title,
      font: {
        size: 16,
        color: isDark ? '#F9FAFB' : '#111827'
      }
    },
    xaxis: {
      title: {
        text: xAxis,
        font: {
          color: isDark ? '#D1D5DB' : '#374151'
        }
      },
      tickfont: {
        color: isDark ? '#D1D5DB' : '#374151'
      },
      gridcolor: isDark ? '#374151' : '#E5E7EB'
    },
    yaxis: {
      title: {
        text: yAxis,
        font: {
          color: isDark ? '#D1D5DB' : '#374151'
        }
      },
      tickfont: {
        color: isDark ? '#D1D5DB' : '#374151'
      },
      gridcolor: isDark ? '#374151' : '#E5E7EB'
    },
    plot_bgcolor: 'transparent',
    paper_bgcolor: 'transparent',
    font: {
      color: isDark ? '#F9FAFB' : '#111827'
    },
    legend: {
      font: {
        color: isDark ? '#D1D5DB' : '#374151'
      }
    },
    margin: { t: 40, r: 30, b: 50, l: 50 },
    height: 400
  }), [title, xAxis, yAxis, isDark]);

  const config = {
    displayModeBar: true,
    displaylogo: false,
    modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d'],
    responsive: true
  };

  return (
    <div className={`card ${className}`}>
      <div className="chart-header">
        <h3>{title}</h3>
        <select
          value={currentChartType}
          onChange={(e) => setCurrentChartType(e.target.value)}
          className="chart-type-select"
        >
          {chartTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div className="chart-container">
        {data && data.length > 0 ? (
          <Plot
            data={processedData}
            layout={layout}
            config={config}
            style={{ width: '100%', height: '400px' }}
          />
        ) : (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '16rem',
            color: '#6b7280'
          }}>
            <div className="text-center">
              <svg
                style={{
                  margin: '0 auto',
                  height: '3rem',
                  width: '3rem',
                  color: '#9ca3af'
                }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              <p style={{ marginTop: '0.5rem' }}>No data available</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChartCard;