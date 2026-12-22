
import {BrowserRouter,Link,Routes,Route} from 'react-router';



function Home()
{
    return(
        <h1>
            this is home page
        </h1>
    )
}
function About()
{
    return(
        <h1>
            this is about page
        </h1>
    )
}
function Contact()
{
    return(
        <h1>
            this is contact page
        </h1>
    )
}
function App()
{

    return(
        <BrowserRouter>
        <nav>

            <Link to="/">home</Link>
            <Link to="/contact">contact</Link>
            <Link to="/about">about</Link>
        </nav>

        <Routes>
            < Route path="/" element={<Home/>} />
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>

        </Routes>
        

        </BrowserRouter>
    )

   

}

export default App ;