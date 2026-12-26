import { createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit'

const fetchdata = createAsyncThunk(
    
        'github/fetch',
        async(arg,thunkapi)=>
        {
            try{
                const respose = await fetch("https://api.github.com/users?per_page=20");
                const data = await respose.json();
                return data;

            }
            catch(err)
            {
                return err.message ;

            }

        }
    
)

const slice1 = createSlice(
    {
        name:"slice1",
       initialState:{data:[],
            loading:false,
            error:null
        },
        reducers:{},
      extraReducers:(builder)=>
      {
        builder
        .addCase(fetchdata.pending,(state)=>{state.loading=true})
        .addCase(fetchdata.fulfilled,(state,action)=>
        { state.loading=false;
           state.data = action.payload;
        })
        .addCase(fetchdata.rejected,(state,action)=>{
            state.loading=false;
           state.error = action.payload;

        })
      }
     

    }
)

export default slice1.reducer;
export {fetchdata};
