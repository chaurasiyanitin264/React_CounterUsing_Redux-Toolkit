import { createSlice } from "@reduxjs/toolkit";

const CounterSlice=createSlice({
    name:"counter",
    initialState:{
        cnt:0
    },
    reducers:{
       IncreMent:(state,actions)=>{
        state.cnt=state.cnt+1;
       },
       Decrement:(state,actions)=>{
        state.cnt=state.cnt-1
       }
    }
})
export const {IncreMent,Decrement}=CounterSlice.actions;
export default CounterSlice.reducer;