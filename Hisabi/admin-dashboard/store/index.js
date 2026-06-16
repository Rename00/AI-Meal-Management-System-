import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import dashboardReducer from './dashboardSlice';

export default configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
  },
});
