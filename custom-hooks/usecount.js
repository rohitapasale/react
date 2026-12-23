import { useState } from "react";


export default function usecount()
{
    const [count,setcount] = useState(0);

    function increment()
    {
        setcount(count+1);

    }
    function decrement()
    {
        setcount(count-1);

    }
    return {count,setcount,increment,decrement};
}