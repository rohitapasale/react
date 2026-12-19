

import {createRoot} from 'react-dom/client';
import react, { useEffect, useState } from 'react';



function Main()
{
    const [color,setcolor] = useState("black");

    console.log("hello")

    //document.getElementById("body").style.backgroundColor = color ;

    useEffect(()=>
    {
        document.getElementById("body").style.backgroundColor = color ;


    },[color])


    return(

        <>

    

    <div className='color'> 


        
  <button className="but" style={{ backgroundColor: "red" }} onClick={()=>setcolor("red")}>
    red
</button>
     <button className='but' style={{backgroundColor:"blue"}}  onClick={()=>setcolor("blue")}>
        blue 

    </button>
     <button className='but' style = {{backgroundColor:"orange"}} onClick={()=>setcolor("orange")}>
        orange

    </button>



    

    </div>
    </>
    )

}


const root = createRoot(document.getElementById("root"));
root.render(<Main/>);
