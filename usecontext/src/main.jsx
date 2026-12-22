import {createRoot} from 'react-dom/client';
import { createContext, use } from 'react';

import App from './app'


 const Usercontext = createContext();
 export default Usercontext ;

const root = createRoot(document.getElementById("root"));

root.render(
    <>

    <App/>
    </>
)