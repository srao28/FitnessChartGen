import { useState, useEffect, useMemo } from 'react';
import Papa from 'papaparse';

const KAGGLE_CSV_URL = 'https://raw.githubusercontent.com/jockeroika/life-style-data/main/fitness_data.csv';
const LOCAL_CSV_URL = '/fitness_data.csv';
const FALLBACK_CSV_URL = '/sample-data.csv';

// Helper function to convert numeric experience level to label
const getExperienceLevelLabel = (numericLevel) => {
  const level = parseFloat(numericLevel);
  if (level <= 1) return 'Beginner';
  if (level <= 2) return 'Intermediate';
  if (level <= 3) return 'Advanced';
  return 'Expert';
};

export const useFitnessData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    gender: 'all',
    workoutType: 'all',
    experienceLevel: 'all'
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Try local dataset first, then fallback URLs
        let response;
        try {
          response = await fetch(LOCAL_CSV_URL);
          if (!response.ok) throw new Error('Local file not found');
        } catch (localError) {
          console.warn('Local dataset not available, trying Kaggle URL...');
          response = await fetch(KAGGLE_CSV_URL);
          if (!response.ok) {
            console.warn('Kaggle URL failed, trying fallback...');
            response = await fetch(FALLBACK_CSV_URL);
            if (!response.ok) {
              throw new Error(`Failed to fetch data from all sources: ${response.status}`);
            }
          }
        }

        const csvText = await response.text();
        
        // Parse CSV data
        Papa.parse(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            if (results.errors.length > 0) {
              console.warn('CSV parsing warnings:', results.errors);
            }
            
            // Clean and transform the data based on the actual dataset structure
            const cleanedData = results.data.map(row => {
              const experienceLevelNumeric = parseFloat(row.Experience_Level) || 1;
              return {
                id: Math.random().toString(36).substr(2, 9),
                gender: row.Gender || 'Unknown',
                age: parseFloat(row.Age) || 0,
                height: parseFloat(row['Height (m)']) || 0,
                weight: parseFloat(row['Weight (kg)']) || 0,
                bmi: parseFloat(row.BMI) || 0,
                workoutType: row.Workout_Type || 'Unknown',
                experienceLevel: experienceLevelNumeric,
                experienceLevelLabel: getExperienceLevelLabel(experienceLevelNumeric),
                caloriesBurned: parseFloat(row.Calories_Burned) || 0,
                avgBPM: parseFloat(row.Avg_BPM) || 0,
                maxBPM: parseFloat(row.Max_BPM) || 0,
                restingBPM: parseFloat(row.Resting_BPM) || 0,
                fatPercentage: parseFloat(row.Fat_Percentage) || 0,
                muscleMass: parseFloat(row['lean_mass_kg']) || 0,
                dietType: row.diet_type || 'Balanced',
                proteinIntake: parseFloat(row.Proteins) || 0,
                carbIntake: parseFloat(row.Carbs) || 0,
                fatIntake: parseFloat(row.Fats) || 0,
                waterIntake: parseFloat(row['Water_Intake (liters)']) || 0,
                sleepHours: parseFloat(row['Daily meals frequency']) || 0,
                stressLevel: parseFloat(row.rating) || 0,
                stepsPerDay: parseFloat(row.Sets) || 0,
                workoutDuration: parseFloat(row['Session_Duration (hours)']) || 0,
                workoutFrequency: parseFloat(row['Workout_Frequency (days/week)']) || 0,
                heartRateMax: parseFloat(row.Max_BPM) || 0,
                heartRateRest: parseFloat(row.Resting_BPM) || 0,
                flexibility: parseFloat(row.Reps) || 0,
                endurance: parseFloat(row['Burns Calories (per 30 min)']) || 0,
                strength: parseFloat(row.Sets) || 0,
                calories: parseFloat(row.Calories) || 0,
                mealType: row.meal_type || 'Unknown',
                mealName: row.meal_name || 'Unknown',
                exerciseName: row['Name of Exercise'] || 'Unknown',
                sets: parseFloat(row.Sets) || 0,
                reps: parseFloat(row.Reps) || 0,
                targetMuscle: row['Target Muscle Group'] || 'Unknown',
                equipment: row['Equipment Needed'] || 'Unknown',
                difficulty: row['Difficulty Level'] || 'Unknown',
                date: new Date().toISOString().split('T')[0]
              };
            }).filter(row => 
              row.age > 0 && 
              row.height > 0 && 
              row.weight > 0 &&
              row.workoutType !== 'Unknown' &&
              row.gender !== 'Unknown'
            );

            setData(cleanedData);
            setLoading(false);
          },
          error: (error) => {
            setError(error.message);
            setLoading(false);
          }
        });
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter data based on current filters
  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    const filtered = data.filter(row => {
      // Gender filter
      if (filters.gender !== 'all' && row.gender !== filters.gender) {
        return false;
      }
      
      // Workout type filter
      if (filters.workoutType !== 'all' && row.workoutType !== filters.workoutType) {
        return false;
      }
      
      // Experience level filter (use the pre-computed label)
      if (filters.experienceLevel !== 'all' && row.experienceLevelLabel !== filters.experienceLevel) {
        return false;
      }
      
      return true;
    });
    
    console.log('Filtering data:', {
      totalRecords: data.length,
      filteredRecords: filtered.length,
      filters: filters
    });
    
    return filtered;
  }, [data, filters]);

  // Get unique values for filter options
  const filterOptions = useMemo(() => {
    if (!data || data.length === 0) {
      return {
        genders: [],
        workoutTypes: [],
        experienceLevels: []
      };
    }
    
    const genders = [...new Set(data.map(row => row.gender))].filter(Boolean).sort();
    const workoutTypes = [...new Set(data.map(row => row.workoutType))].filter(Boolean).sort();
    const experienceLevels = [...new Set(data.map(row => row.experienceLevelLabel))].filter(Boolean).sort();
    
    const options = {
      genders,
      workoutTypes,
      experienceLevels
    };
    
    console.log('Filter options generated:', options);
    
    return options;
  }, [data]);

  // Calculate statistics
  const statistics = useMemo(() => {
    if (filteredData.length === 0) return null;

    const totalParticipants = filteredData.length;
    const avgAge = filteredData.reduce((sum, row) => sum + row.age, 0) / totalParticipants;
    const avgBMI = filteredData.reduce((sum, row) => sum + row.bmi, 0) / totalParticipants;
    const avgCalories = filteredData.reduce((sum, row) => sum + row.caloriesBurned, 0) / totalParticipants;
    const avgBPM = filteredData.reduce((sum, row) => sum + row.avgBPM, 0) / totalParticipants;

    return {
      totalParticipants,
      avgAge: Math.round(avgAge * 10) / 10,
      avgBMI: Math.round(avgBMI * 10) / 10,
      avgCalories: Math.round(avgCalories * 10) / 10,
      avgBPM: Math.round(avgBPM * 10) / 10
    };
  }, [filteredData]);

  const updateFilters = (newFilters) => {
    console.log('updateFilters called with:', newFilters);
    setFilters(prev => {
      const updated = { ...prev, ...newFilters };
      console.log('Filter state updated from:', prev, 'to:', updated);
      return updated;
    });
  };

  const resetFilters = () => {
    console.log('Resetting all filters');
    setFilters({
      gender: 'all',
      workoutType: 'all',
      experienceLevel: 'all'
    });
  };

  return {
    data,
    filteredData,
    loading,
    error,
    filters,
    filterOptions,
    statistics,
    updateFilters,
    resetFilters
  };
};