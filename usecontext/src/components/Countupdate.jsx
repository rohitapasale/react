
import { useContext } from "react"
import Usercontext from "../main"
 export default function Countupdate(){


    const {count,setcount } = useContext(Usercontext)

    return(

        
        <>
        <h2>
            count in body {count}
        </h2>
        <button onClick={()=>setcount(count+1)}>
            increment {count}
        </button>
        
        </>
    )

}