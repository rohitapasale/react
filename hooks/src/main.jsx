import { StrictMode, useState,memo } from 'react'
import { createRoot } from 'react-dom/client'



function Child2() {
  

  console.log("child 2 rendering ");
  return(
    <>
    <h2>
      this is child component 2
    </h2>
    </>
  )

}
 Child2 =memo(Child2);




  const Child = memo(function Child()
{
  console.log("chid componet 1");
  return(
    <>
  <h2>
    child component
  </h2>
  <Child2/>
  </>
  
)

})


function App()
{

  const [count,setcount] = useState(0);

  return(<>
  <Child/>
  <div>
    <h2> count {count} </h2>
    <button onClick={()=>
      {
        setcount(count+1);
      }
    }>increament</button>


  </div>



  </>)
}



const root = createRoot(document.getElementById("root"));
root.render(<App/>)