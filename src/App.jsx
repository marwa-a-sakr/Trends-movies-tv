import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Component/Layout/Layout";
import Movies from "./Component/Movies/Movies";
import Tv from "./Component/Tv/Tv";


let routers = createBrowserRouter([
  {path:"",element:<Layout/>,children:[
    {index:true,element:<Movies/>},
    {path:"tv",element:<Tv/>}
  ]}
])

export default function App() {
  return <>
    <RouterProvider router={routers}></RouterProvider>
  </>
}
