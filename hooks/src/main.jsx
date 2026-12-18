import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'




function Counter()
{
  const [count,setcount] = useState(0);

  
  function increase()
  {
    setcount(count+1);
  }
  function decrease()
  {
    setcount(count-1);
  }
  return (
    <>
    <h1>count is {count}</h1>
    <button onClick={increase}> increment {count}</button>
    <button onClick={decrease}>decrease {count}</button>
    </>
  )


}

const root = createRoot(document.getElementById("root"));
root.render(<Counter/>)