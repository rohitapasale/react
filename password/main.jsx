
import react, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client'





function App()

{

     const [length,setlength]  = useState(10);
     const [number,setnumber ] = useState(false);
     const [character,setcharcter ] = useState(false);
     const [password,setpassword] = useState("ajjkkkkkk");


   
      useEffect(()=>
    {
        let src = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUBVWXYZ" ;
        if(number)
            src+="0123456789" ;
        if(character)
            src+="!@#$%^&*(){}";
        let pass = "";

        for(let i=0;i<length;i++)
        {
            pass+= src[Math.floor(Math.random() * src.length)];

        }
        setpassword(pass);

    },[length,number,character])
    

    return(
        <>

       
        <h1>password : {password}</h1>
        <div id = "second">

            <input type="range"  min = "10" max = "30" id="range"  onClick={(e)=>
                {
                    setlength(e.target.value)

                }
            } />
            <label htmlFor="range">length {length} </label>

            <input type="checkbox" id="number" onClick={(e)=>
                {
                    setnumber(!number);
                }
            } />
            <label htmlFor="number">number</label>


            <input type="checkbox" id="character" onClick={()=>
                {
                    setcharcter(!character);
                }
            } />
            <label htmlFor="character" > charcter</label>


        </div>
        
        
        </>
    )
}




const root = createRoot(document.getElementById("root"));
root.render(<App/>)