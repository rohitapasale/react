import { createContext, useState} from "react"
import Body from "./components/body";
import Header from './components/header'

import Usercontext  from "./main";
 

 export default function App()
{

    const [count,setcount] = useState(0);



    return(
        <>
        <Usercontext value = {{count,setcount}}>
        <Header  />
        <Body />
        </Usercontext>
        </>
    )
}