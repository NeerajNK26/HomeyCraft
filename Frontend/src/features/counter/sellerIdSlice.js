import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  sellerId: null,
};

const sellerSlice = createSlice({
  name: 'SellerId',
  initialState,
  reducers: {
    setSellerId: (state, action) => {
      state.sellerId = action.payload;
    },
    clearSellerId: (state) => {
      state.sellerId = null;
    },
  },
});

export const { setSellerId, clearSellerId } = sellerSlice.actions;

export const selectSellerId = (state) => state.SellerId.sellerId;

export default sellerSlice.reducer;
