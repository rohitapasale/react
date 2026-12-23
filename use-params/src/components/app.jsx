import {BrowserRouter,Route,Routes } from 'react-router'
import Home from './home'
import Allprofiles from './allprofiles'
import User from './user'


export default function App()
{
    return(
        <BrowserRouter>

        <Routes>

            <Route path="/" element={<Home/>}> 

            </Route>
            <Route path="/allprofiles" element={<Allprofiles/>}></Route>
                    <Route path="/profile/:name" element={<User />} />


        </Routes>



        </BrowserRouter>
    
    )
}