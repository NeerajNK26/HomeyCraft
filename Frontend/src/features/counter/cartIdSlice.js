import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartId: null,
};

const cartIdSlice = createSlice({
  name: 'CartId',
  initialState,
  reducers: {
    setCartId: (state, action) => {
      state.cartId = action.payload;
    },
    clearCartId: (state) => {
      state.cartId = null;
    },
  },
});

export const { setCartId, clearCartId } = cartIdSlice.actions;

export const selectCartId = (state) => state.CartId.cartId;

export default cartIdSlice.reducer;
