import { configureStore } from "@reduxjs/toolkit";
import isUserLoginReducer from "../features/counter/userLoginSlice";
import isSellerLoginReducer from "../features/counter/sellerLoginSlice";
import userEmailReducer from "../features/counter/userEmailSlice";
import sellerIdReducer from "../features/counter/sellerIdSlice";
import userTokenReducer from "../features/counter/userTokenSlice"


export default configureStore({

    reducer:{
        IsUserlogin : isUserLoginReducer,
        IsSellerlogin : isSellerLoginReducer,
        UserEmail : userEmailReducer,
        SellerId : sellerIdReducer,
        UserToken : userTokenReducer
        
    }
})