import type React from "react"
import { useAuthStore } from "../../store/authStore"
import { Navigate } from "react-router-dom"

const PublicRoute = ({children}:{children:React.ReactNode}) => {
    const {user,loading} = useAuthStore()
    if(loading) return <p>Loading...</p>
    if(user) return <Navigate to={'/tasks'} replace/>
  return children
}

export default PublicRoute