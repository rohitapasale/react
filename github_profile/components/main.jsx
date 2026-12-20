

import React from "react";
import {createRoot} from 'react-dom/client'
import Heading from "./head";
import Body from "./body";


function App()
{
    return(
        <>
        <Heading/>
        <Body/>
        
        </>
    )
}



const root = createRoot(document.getElementById("root"));
root.render(
    <App/>
)