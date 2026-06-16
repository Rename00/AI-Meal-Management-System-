import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import messReducer from './messSlice';

export default configureStore({
  reducer: {
    auth: authReducer,
    mess: messReducer,
  },
});
