import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  stats: null,
  revenue: [],
  userAnalytics: null,
  loading: false,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setStats: (state, action) => {
      state.stats = action.payload;
    },
    setRevenue: (state, action) => {
      state.revenue = action.payload;
    },
    setUserAnalytics: (state, action) => {
      state.userAnalytics = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const { setStats, setRevenue, setUserAnalytics, setLoading } = dashboardSlice.actions;
export default dashboardSlice.reducer;
