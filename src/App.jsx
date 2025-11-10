import './App.css'


import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import About from './Pages/About';
import Home from './Pages/Home';
import RouteLayOut from './RouteLayOut';
import SuccesStory from './Pages/SuccesStory';


const router = createBrowserRouter([
  {
    path: "/",
    Component: RouteLayOut,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "SuccesStory", Component: SuccesStory },
    ],
  },
]);



function App() {

  return (
    <>

      <RouterProvider router={router} />,
    </>
  )
}

export default App
