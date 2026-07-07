import { useAuth } from "../hooks/useAuth"
import { Navigate } from "react-router"


const Protected = ({children}) => {

  const { user, loading} = useAuth();


  if(loading){
    return null; // stay blank while checking auth, no flash
  }

   if(!user){
    return <Navigate to="/" />
   }

  return children
}

export default Protected
