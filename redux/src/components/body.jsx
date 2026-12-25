import { useSelector,useDispatch } from "react-redux";
import { increment,decrement } from "./conuterslice";

export default function Body()
{
    const count = useSelector((state)=>state.counter.count);
    const dispatch = useDispatch();

    return(
        <div>

            <h2>
                count in body is {count}
            </h2>
        <button onClick={()=>
            {
                dispatch(increment())
            }
        }> 
            increment

        </button>
        <button onClick={()=>
            {
                dispatch(decrement());
            }
        }>
         decrement
        </button>
        </div>
    )
}