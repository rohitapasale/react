import { useRef, useState } from "react";

function Stopwatch()
{

    const [start,setstart] = useState(false);
    const [stop,setstop] = useState(false);
    const [reset,setreset] = useState(false);
    const [time,settime] = useState(0);
    const refernce = useRef(null);
    
    function begin()
    {
        if(refernce.current===null)
        {
            refernce.current = setInterval(() => {
                settime((prev)=>prev+1);
                
            },1000);
        }

    }
    function end()
    {
        if(refernce.current!=null)
        {
            clearInterval(refernce.current);
            refernce.current=null;
           // settime(0);
        }
    }
    function newbegin()
    {
        settime(0);
    }

    return(

       <div id =  "stopwatch">
        <h2 id="h2">{time}</h2>
        <button className="but" onClick={begin}>
            start
        </button>
        <br/>
        <button className="but" onClick={end}>
            stop 

        </button>
        <br>
        </br>
        <button className="but" onClick={newbegin}>reset</button>

       </div>
    )


}

export default Stopwatch;