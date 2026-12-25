import { useSelector,useDispatch } from "react-redux";
import { increment,decrement } from "./conuterslice";
export default function Header()
{
    const count = useSelector((state)=>state.counter.count);
    const dispatch = useDispatch();

    return(
        <h2>
            hello rohit count is {count}
        </h2>
    )


}