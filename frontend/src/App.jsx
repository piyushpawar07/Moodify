import { RouterProvider } from "react-router";
import {router} from "../src/app.routes";
import '../src/features/shared/styles/global.scss';
import { AuthProvider } from "./features/auth/auth.provider";

const App = () => {
  return (
    <AuthProvider>
       <RouterProvider router = {router}> </RouterProvider>
    </AuthProvider>
  )
}

export default App
