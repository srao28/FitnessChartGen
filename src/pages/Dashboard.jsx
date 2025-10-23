import { useState, useEffect } from 'react';
import { useFitnessData } from '../hooks/useFitnessData';
import FilterPanel from '../components/FilterPanel';
import ChartCard from '../components/ChartCard';
import ThemeToggle from '../components/ThemeToggle';

const Dashboard = () => {
  const {
    data,
    filteredData,
    loading,
    error,
    filters,
    filterOptions,
    statistics,
    updateFilters,
    resetFilters
  } = useFitnessData();

  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(isDark));
  }, [isDark]);

  // Debug logging
  useEffect(() => {
    console.log('Dashboard: Data loaded:', data.length, 'records');
    console.log('Dashboard: Filter options:', filterOptions);
    console.log('Dashboard: Current filters:', filters);
    console.log('Dashboard: Filtered data:', filteredData.length, 'records');
  }, [data, filterOptions, filters, filteredData]);

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p style={{ color: '#6b7280', marginTop: '1rem' }}>Loading fitness data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <div className="error-message">
          <strong>Error Loading Data:</strong>
          <span> {error}</span>
        </div>
        <button
          onClick={() => window.location.reload()}
          className="btn btn-primary"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', transition: 'all 0.3s ease' }}>
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <div className="flex items-center">
            <h1>Fitness Data Visualizer</h1>
            <span style={{
              marginLeft: '0.75rem',
              padding: '0.25rem 0.5rem',
              fontSize: '0.75rem',
              fontWeight: '500',
              background: '#dbeafe',
              color: '#1e40af',
              borderRadius: '9999px'
            }}>
              {filteredData.length} of {data.length} records
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Data Summary for Debugging */}
        {data.length > 0 && (
          <div style={{
            background: '#f3f4f6',
            padding: '1rem',
            borderRadius: '0.5rem',
            marginBottom: '1rem',
            fontSize: '0.875rem',
            color: '#374151'
          }}>
            <strong>Data Summary:</strong> {data.length} total records loaded
            <br />
            <strong>Available Genders:</strong> {filterOptions.genders.join(', ')}
            <br />
            <strong>Available Workout Types:</strong> {filterOptions.workoutTypes.join(', ')}
            <br />
            <strong>Available Experience Levels:</strong> {filterOptions.experienceLevels.join(', ')}
            <br />
            <strong>Current Filters:</strong> Gender={filters.gender}, Type={filters.workoutType}, Level={filters.experienceLevel}
          </div>
        )}

        {/* Statistics Cards */}
        {statistics && (
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-number">
                {statistics.totalParticipants}
              </div>
              <div className="stat-label">
                Participants
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {statistics.avgAge}
              </div>
              <div className="stat-label">
                Avg Age
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {statistics.avgBMI}
              </div>
              <div className="stat-label">
                Avg BMI
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {statistics.avgCalories}
              </div>
              <div className="stat-label">
                Avg Calories
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-number">
                {statistics.avgBPM}
              </div>
              <div className="stat-label">
                Avg BPM
              </div>
            </div>
          </div>
        )}

        {/* Filter Panel */}
        <FilterPanel
          filters={filters}
          filterOptions={filterOptions}
          onFiltersChange={updateFilters}
          onResetFilters={resetFilters}
          filteredCount={filteredData.length}
          totalCount={data.length}
        />

        {/* Charts Grid */}
        <div className="grid grid-cols-1" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '1.5rem' }}>
          {/* Calories Burned vs Workout Type */}
          <ChartCard
            title="Calories Burned by Workout Type"
            data={filteredData}
            xAxis="workoutType"
            yAxis="caloriesBurned"
            isDark={isDark}
          />

          {/* Average BPM vs Experience Level */}
          <ChartCard
            title="Average BPM by Experience Level"
            data={filteredData}
            xAxis="experienceLevelLabel"
            yAxis="avgBPM"
            isDark={isDark}
          />

          {/* BMI vs Fat Percentage */}
          <ChartCard
            title="BMI vs Fat Percentage"
            data={filteredData}
            xAxis="bmi"
            yAxis="fatPercentage"
            colorBy="gender"
            chartType="scatter"
            isDark={isDark}
          />

          {/* Distribution by Diet Type */}
          <ChartCard
            title="Distribution by Diet Type"
            data={filteredData}
            xAxis="dietType"
            yAxis="weight"
            chartType="pie"
            isDark={isDark}
          />

          {/* Age Distribution */}
          <ChartCard
            title="Age Distribution"
            data={filteredData}
            xAxis="age"
            yAxis="age"
            chartType="histogram"
            isDark={isDark}
          />

          {/* Macronutrient Intake */}
          <ChartCard
            title="Protein vs Carb Intake"
            data={filteredData}
            xAxis="proteinIntake"
            yAxis="carbIntake"
            colorBy="dietType"
            chartType="scatter"
            isDark={isDark}
          />

          {/* Workout Duration by Type */}
          <ChartCard
            title="Workout Duration by Type"
            data={filteredData}
            xAxis="workoutType"
            yAxis="workoutDuration"
            isDark={isDark}
          />

          {/* Heart Rate Analysis */}
          <ChartCard
            title="Max vs Rest Heart Rate"
            data={filteredData}
            xAxis="heartRateRest"
            yAxis="heartRateMax"
            colorBy="experienceLevelLabel"
            chartType="scatter"
            isDark={isDark}
          />
        </div>

        {/* Additional Insights */}
        <div className="mt-6 grid grid-cols-1" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '1.5rem' }}>
          {/* Sleep vs Stress Analysis */}
          <ChartCard
            title="Sleep Hours vs Stress Level"
            data={filteredData}
            xAxis="sleepHours"
            yAxis="stressLevel"
            colorBy="gender"
            chartType="scatter"
            isDark={isDark}
          />

          {/* Steps per Day Distribution */}
          <ChartCard
            title="Steps per Day Distribution"
            data={filteredData}
            xAxis="stepsPerDay"
            yAxis="stepsPerDay"
            chartType="histogram"
            isDark={isDark}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>Fitness Data Visualizer - Interactive Analytics Dashboard</p>
          <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
            Data source: Kaggle Fitness Dataset | Built with React + Vite + Plotly.js
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;