# Fitness Data Visualizer

An interactive fitness analytics dashboard built with React, Vite, and Plotly.js that fetches real fitness data from Kaggle and provides comprehensive visualizations and insights.

## 🚀 Features

- **Interactive Data Visualization**: Multiple chart types (Bar, Line, Scatter, Pie, Histogram) using Plotly.js
- **Dynamic Filtering**: Filter data by Gender, Workout Type, and Experience Level
- **Dark/Light Mode**: Toggle between themes with persistent preference
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Data**: Fetches live fitness data from Kaggle CSV datasets
- **Modern UI**: Clean, professional interface built with TailwindCSS

## 📊 Analytics Dashboard

The dashboard provides insights into various fitness metrics:

- **Calories Burned vs Workout Type**: Analyze which workouts burn the most calories
- **Average BPM by Experience Level**: Heart rate patterns across different fitness levels
- **BMI vs Fat Percentage**: Body composition analysis with gender breakdown
- **Diet Type Distribution**: Nutritional pattern analysis
- **Age Distribution**: Demographics of fitness participants
- **Macronutrient Analysis**: Protein vs Carb intake correlations
- **Workout Duration**: Time spent on different workout types
- **Heart Rate Analysis**: Max vs Rest heart rate relationships
- **Sleep vs Stress**: Correlation between rest and stress levels
- **Activity Tracking**: Steps per day distribution

## 🛠️ Tech Stack

- **Frontend**: React 19 with Vite
- **Styling**: TailwindCSS with custom dark mode
- **Visualization**: Plotly.js via react-plotly.js
- **Data Processing**: PapaParse for CSV parsing
- **Icons**: Heroicons for UI elements
- **Fonts**: Inter font family

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd fitness-data-visualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/
│   ├── ChartCard.jsx          # Reusable chart component with Plotly.js
│   ├── FilterPanel.jsx        # Dynamic filtering interface
│   └── ThemeToggle.jsx        # Dark/light mode toggle
├── hooks/
│   └── useFitnessData.js      # Data fetching and processing logic
├── pages/
│   └── Dashboard.jsx          # Main dashboard page
├── App.jsx                    # Root application component
└── main.jsx                   # Application entry point
```

## 🎨 UI Components

### ChartCard
- Dynamic chart type switching (Bar, Line, Scatter, Pie, Histogram)
- Responsive design with hover interactions
- Dark mode support with theme-aware colors
- Error handling for missing data

### FilterPanel
- Collapsible filter interface
- Real-time data filtering
- Active filter indicators
- Reset functionality

### ThemeToggle
- Persistent theme preference
- Smooth transitions
- Accessible design with proper ARIA labels

## 📈 Data Sources

The application uses real fitness data from the Kaggle "Life Style Data" dataset, including:

- Personal metrics (age, height, weight, BMI)
- Workout data (type, duration, calories burned)
- Health metrics (heart rate, fat percentage, muscle mass)
- Lifestyle data (diet, sleep, stress levels)
- Activity tracking (steps, water intake)

## 🔧 Customization

### Adding New Chart Types

1. Extend the `chartTypes` array in `ChartCard.jsx`
2. Add processing logic in the `processedData` useMemo hook
3. Update the layout configuration as needed

### Adding New Filters

1. Update the `filters` state in `useFitnessData.js`
2. Add filter UI in `FilterPanel.jsx`
3. Update the filtering logic in the `filteredData` useMemo

### Styling

The application uses TailwindCSS with a custom color palette. Modify `tailwind.config.js` to customize:

- Color scheme
- Typography
- Spacing
- Component styles

## 🚀 Deployment

The application can be deployed to any static hosting service:

- **Vercel**: `vercel --prod`
- **Netlify**: Connect your repository for automatic deployments
- **GitHub Pages**: Use the `npm run build` output

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

---

Built with ❤️ using React, Vite, and Plotly.js