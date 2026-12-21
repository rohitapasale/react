import { StrictMode, use, useCallback, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'


function Counter()
{
  const [count,setcount] = useState(0);
  const [num,setnum] = useState(10000000);




  const sum = useMemo(
    function() {
        console.log( "sum is executing"  );
    let result = 0;
    for(let i=0;i<=num;i++)
      result+=i;

    return result ;

    },[num]
  )
   
  // function sum(num)
  // {
  //     console.log( "sum is executing"  );
  //   let result = 0;
  //   for(let i=0;i<=num;i++)
  //     result+=i;

  //   return result ;
  // }

const result = sum

  return(
    <>
    <h2>count {count}</h2>
    <button onClick={()=>
      {
        setcount(count+1);
      }
    }>increment {count}</button>
    <h2> result is {result}</h2>
    <button onClick={()=>
      {
        setnum(num+100)
      }
    }>increment number {num} by 100 </button>
    
    </>
  )
}


const root = createRoot(document.getElementById("root"));
root.render(
  <Counter></Counter>
)