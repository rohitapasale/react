import react, {  useCallback, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'





// function Child()
// {

//   console.log("child is rendering ")
//   return (
//     <>
    
//     <h2>child component</h2>
//     </>
//   )
// }

const Child = react.memo(()=>
{
   console.log("child is rendering ")
  return (
    <>
    
    <h2>child component</h2>
    </>
  )
})

function App()
{

  const [count,setcount] = useState(0);


  //let num = 10000000;
  // function sum()
  // {
  //   let result = 0;
  //   console.log("sum rendering ");
  //   for(let i=1;i<=100003;i++){
  //     result+=i
  //   }

  //   return result;

  // }

const sum = useMemo(()=>
{
  let result = 0;
    console.log("sum rendering ");
    for(let i=1;i<=100003;i++){
      result+=i
    }

    return result;
},[])

  let answer = sum;

  // function greet()
  // {
  //   console.log("hi",count);

  // }
  // greet();

  const greet =  useCallback(()=>
  {
    console.log("hi",count);

  },[])

  greet();



  return(
    <>
    <h2 style={{margin:"10px"}}>count {count}</h2>
    <button onClick={()=>
      {
        setcount(count+1);
      }
    } style={{margin:"10px"}}>increase {count}</button>
    <button onClick={()=>
      {
        setcount(count-1);
      }
    }>decrease {count}</button>

    <h2>sum is {answer}</h2>
    <Child/>

    
    
    </>
  )
}



const root = createRoot(document.getElementById("root"));
root.render(<App/>);