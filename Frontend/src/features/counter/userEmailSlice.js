import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  email: null,
};

const emailSlice = createSlice({
  name: 'UserEmail',
  initialState,
  reducers: {
    setEmail: (state, action) => {
      state.email = action.payload;
    },
    clearEmail: (state) => {
      state.email = null;
    },
  },
});

export const { setEmail, clearEmail } = emailSlice.actions;

export const selectEmail = (state) => state.UserEmail.email;

export default emailSlice.reducer;
