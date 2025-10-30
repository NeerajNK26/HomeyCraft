import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  productId: null,
};

const productIdSlice = createSlice({
  name: 'ProductId',
  initialState,
  reducers: {
    setProductId: (state, action) => {
      state.productId = action.payload;
    },
    clearProductId: (state) => {
      state.productId = null;
    },
  },
});

export const { setProductId, clearProductId } = productIdSlice.actions;

export const selectProductId = (state) => state.ProductId.productId;

export default productIdSlice.reducer;
