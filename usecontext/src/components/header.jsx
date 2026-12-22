

import { useContext } from "react"
import Usercontext from "../main"
export default function Header()
{
   const {count,setcount } = useContext(Usercontext);

    return(
        <>
        <h1> header count {count}</h1>

        </>
    )
}