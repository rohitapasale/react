
import usecount from "./usecount";
export default function Header()
{
const {count,setcount} = usecount();

console.log("header");
return(
    <div>
        <h1>
            count in header {count}
        </h1>
    </div>
)
}