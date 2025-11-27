import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Home from "./Components/Home";

const AppRoute=createBrowserRouter([
  {
    path:"/",
    element:<Login/>,
  },
  {
    path:"/signup",
    element:<Signup/>
  },
  {
    path:"/home",
    element:<Home/>
  }
])
const App=()=>{
  return(
    <div>
      <RouterProvider router={AppRoute}/>
    </div>
  )
}
export default App;