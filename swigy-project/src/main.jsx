import {createRoot} from 'react-dom/client'
import Header from './Header'
import Body from './Body'
import Footer from './Footer'
import "./index.css";
import { createBrowserRouter,RouterProvider,Outlet} from 'react-router-dom'
import Contact  from './Contact';
import About from './About';
import Error from './Error';
import Error2 from './Error2';

const Applayout = ()=>
{
  return(
    <>
    <Header/>
    <Outlet/>
    </>
  )
}
const setrouter = createBrowserRouter([
  {
    path:'/',
    element:<Applayout/>,
    children :[
      {
        path:'/',
        element:<Body/>
      },
        {
        
    path : '/about',
    element : <About/>,
    errorElement:<Error2/>
  },
  {
    path:'/contact',
    element : <Contact/>
  },
 
    ],
    errorElement:<Error/>
  },

])


const root = createRoot(document.getElementById("root"));
root.render(
  <RouterProvider  router={setrouter}/>
)