import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Contact from './Pages/Contact/Contact.jsx';
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Layout/Root.jsx';
import Home from './Pages/Home/Home.jsx';
import Shop from './Pages/ShopNow/Shop.jsx';
import About from './Pages/About/About.jsx';
import Blog from './Pages/Blog/Blog.jsx';
import SingleProductPage from './Components/SharedComponents/SingleProductPage.jsx';
import Login from './Pages/Login/Login.jsx';
import Register from './Pages/Register/Register.jsx';
const router = createBrowserRouter([
  {
    path : "/",
    Component : Root ,
    children : [
      {
        index : true , Component : Home 
      },
      {
        path : "/Shop" , Component : Shop 
      },
      {
        path : "/About" , Component : About
      },
      {
        path : "/Blog" , Component : Blog
      },
      {
        path : "/shop/:id", Component : SingleProductPage
      },{
        path: "/contact" , Component : Contact  
      },{
        path: "/login" , Component : Login
      },{
        path: "/register" , Component : Register
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router} />
  </StrictMode>,
)
