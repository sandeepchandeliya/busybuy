import { configureStore } from "@reduxjs/toolkit";
import {authReducer} from './authReducer'
import { productReducer } from "./productReducer";

// Configure and export the redux store
export const store = configureStore({
    reducer:{
    authReducer,
    productReducer
    }
})