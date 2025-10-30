import { createSlice } from '@reduxjs/toolkit'

const sellerLoginSlice = createSlice({
    name: 'IsSellerlogin',
    initialState : {
        value :false
    },
    reducers : {
        toggleSeller : state => {
            state.value = true
        },
        toggleSellerBack : state => {
            state.value = false
        }
    }
})

export const {toggleSeller,toggleSellerBack} = sellerLoginSlice.actions
export const selectSellerStatus = (state) => state.IsSellerlogin.value
export default sellerLoginSlice.reducer