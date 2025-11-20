import { Header } from "../UI/Headers"
import { Outlet } from "react-router-dom"
import  Footers  from "../UI/Footer"
import Home from "../../Pages/Home"

export const AppLayout = () => {
    return (
        <>
            <Header />
            <Outlet />
            <Footers />
        </>
    )
}