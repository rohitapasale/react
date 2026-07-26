import foodImg from "./uitils/foodimg.jpeg";
import {Link} from 'react-router-dom';

function Header()
{
    
    return(
        <div className="header">
            <div>
                <img  className = "img"src= {foodImg}  />
            </div>
            <ul>
                <li>
                    <Link to="/about"> about</Link>

                </li>
                <li>
                    <Link to="/contact">contact</Link>
                </li>
                <li>
                    <Link to="/"> home </Link>
                </li>
            </ul>
                </div>




      

    )



}
export default Header ;