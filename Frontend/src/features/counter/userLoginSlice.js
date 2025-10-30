import { createSlice } from '@reduxjs/toolkit'

const userLoginSlice = createSlice({
    name: 'IsUserlogin',
    initialState : {
        value :false
    },
    reducers : {
        toggle : state => {
            state.value = true
        },
        toggleBack : state => {
            state.value = false
        }
    }
})

export const {toggle,toggleBack} = userLoginSlice.actions
export const selectUserStatus = (state) => state.IsUserlogin.value
export default userLoginSlice.reducer