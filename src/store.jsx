import { configureStore } from "@reduxjs/toolkit";
import myConter from "./counterSlice";
const store=configureStore({
    reducer : {
counter:myConter
    }
})
export default store;