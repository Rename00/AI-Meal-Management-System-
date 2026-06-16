import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  messes: [],
  currentMess: null,
  isLoading: false,
  error: null,
};

const messSlice = createSlice({
  name: 'mess',
  initialState,
  reducers: {
    setLoading: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    setMesses: (state, action) => {
      state.messes = action.payload;
      state.isLoading = false;
    },
    setCurrentMess: (state, action) => {
      state.currentMess = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const { setLoading, setMesses, setCurrentMess, setError } = messSlice.actions;
export default messSlice.reducer;
