import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import { AppLayout } from "./Components/Layout/AppLayout";
import { ErrorPage } from "./Components/UI/ErrorPage";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Country from "./Pages/Country";
import Contact from "./Pages/Contact";
import CountryDetails from "./Components/Layout/CountryDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children:[
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },
       {
        path: "country",
        element: <Country />,
      },
        {
        path: "country/:id",
        element: <CountryDetails />,
      },
      {
        path: "contact",
        element: <Contact />,
      },]
  },
])
const App = () => {
  return <RouterProvider router={router}></RouterProvider>
}

export default App;