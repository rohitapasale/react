
import Countupdate  from "./Countupdate";
import Usercontext from "../main";
import { useContext } from "react";
export default function Body()
{

    const {count,setcount} = useContext(Usercontext);
    return(
        <>
        <h2>body is present </h2>
        <Countupdate count={count} setcount={setcount}/>
        </>
    )
}