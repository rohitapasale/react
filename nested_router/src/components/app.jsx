
import {BrowserRouter,Link,Route,Routes, Outlet } from 'react-router'

function Home()
{
    return(
        <h1>this is home page</h1>
    )
}
function Contact()
{
    return(
        <h1>this is contact page</h1>
    )
}


function About()
{
    return(
        <>
        <h1>this is about page</h1>
        </>
    )
}

function Product()
{
    return(
        <>
        
        <h2>
            this is product page
        </h2>
        < Outlet/>
        <nav>
            <Link to="/product/bike">     bike   </Link>
            <Link to="/product/car">  cars  </Link>
        </nav>
        </>
    )

}
function Bike()
{
    return(
        <ol>
            <li>
                hero
            </li>
            <li>
                bullet
            </li>
            <li>
                yamaha
            </li>
        </ol>
    )
}
function Car()
{
    return(
        <ol>
            <li>bmw</li>
            <li>range-rower</li>
            <li>toyoto</li>
            <li>marcdez</li>
        </ol>
    )
}
function App()
{
    return(
        <>
   <BrowserRouter>
   <nav>
    <Link to="/">home       </Link>
    <Link to="/About">   about     </Link>
    <Link to="/Contact">   contact  </Link>
    <Link to ="/product">   products  </Link>



   </nav>
   <Routes>
    <Route path="/" element={<Home/>}>
    </Route>
    <Route path="/about" element={<About/>}>
    </Route>
    <Route path="/contact" element={<Contact/>}></Route>
   
   <Route path="/product" element={<Product/>}>
   <Route path="car" element={<Car/>}></Route>
   <Route path="bike" element={<Bike/>}></Route>

   </Route>
    </Routes>
   </BrowserRouter>
   <footer>
    this s footer presnet
   </footer>
   </>
    )

    
}

export default App;
