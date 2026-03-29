import { Navigate } from "react-router-dom"

export default function ProtectedRoutes({ children }) {


    const isLogged = localStorage.getItem('token')

    // mwgood => ... children
    // not => login 



    if (isLogged) {
        return children
    }
    else {
        return <Navigate to={'/login'} />
    }

}