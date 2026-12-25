import {configureStore} from '@reduxjs/toolkit'
import counterslice from './components/conuterslice';
export const store = configureStore(
    {
       reducer:{ counter:counterslice
       }
    }
);

export default store;
