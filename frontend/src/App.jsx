import { RouterProvider } from "react-router";
import {router} from "../src/app.routes";
import '../src/features/shared/styles/global.scss';
import { AuthProvider } from "./features/auth/auth.provider";
import { SongContextprovider } from "./features/home/song.provider";

const App = () => {
  return (
    <AuthProvider>
      <SongContextprovider>
         <RouterProvider router = {router}> </RouterProvider>
      </SongContextprovider>
    </AuthProvider>
  )
}

export default App
