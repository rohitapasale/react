import { createSlice } from "@reduxjs/toolkit";



const conuterslice = createSlice(
    {
        name:"counter",
         initialState:{
            count:0
         },
         reducers:{
            increment:function(state){
                state.count = state.count+1;    },
            decrement:function(state)
            {
                state.count = state.count-1;
            }



         }
    }
)

export const {increment,decrement} = conuterslice.actions;
export default conuterslice.reducer;