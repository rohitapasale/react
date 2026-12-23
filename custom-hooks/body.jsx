import usecount from "./usecount";
export default function Body()
{
const {count,increment} = usecount();


return(
    <div>
        <h1>
            count in body {count} 
        </h1>
        <button onClick={increment}>increase {count}</button>
    </div>
)
}