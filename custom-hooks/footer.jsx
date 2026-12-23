import usecount from "./usecount";
export default function Footer()
{
const {count,decrement} = usecount();


return(
    <div>
        <h1>
            count in footer {count} 
        </h1>
        <button onClick={decrement}>increase {count}</button>
    </div>
)
}