import { Navigate } from "react-router-dom"

export default function ProtectedAuthRoutes({ children }) {


    const isLogged = localStorage.getItem('token')
    if (isLogged) {
        return <Navigate to={'/'} />
    }
    else {
        return children
    }

}