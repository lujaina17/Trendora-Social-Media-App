import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import { Button, HeroUIProvider } from '@heroui/react'
import MainLayout from './pages/MainLayout/MainLayout'
import Home from './pages/Home/Home'
import Register from './pages/Auth/Register/Register'
import Login from './pages/Auth/Login/Login'
import NotFound from './pages/NotFound/NotFound'
import Notifications from './pages/Notifications/Notifications'
import AuthContextProvider from './context/AuthContext'
import Profile from './pages/Profile/Profile'
import ProtectedRoutes from './components/ProtectedRoutes/ProtectedRoutes'
import ProtectedAuthRoutes from './components/ProtectedRoutes/ProtectedAuthRoutes'
import PostDetails from './pages/PostDetails/PostDetails'
import SavedPosts from './pages/SavedPosts/SavedPosts'
import MyPosts from './pages/MyPosts/MyPosts'
import UserProfile from './pages/UserProfile/UserProfile'
import Settings from './pages/Settings/Settings'
import { Toaster } from 'react-hot-toast'
import { Offline, Online } from 'react-detect-offline'


import { RiWifiOffLine } from "react-icons/ri";

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

const routes = createBrowserRouter([
  // http://localhost:5173/post-details/68e2c0198c0ff7c015caa2a7
  {
    path: '', element: <MainLayout />, children: [
      { path: '', element: <ProtectedRoutes><Home /> </ProtectedRoutes> },
      { path: 'register', element: <ProtectedAuthRoutes><Register /> </ProtectedAuthRoutes> },
      { path: 'login', element: <ProtectedAuthRoutes><Login /> </ProtectedAuthRoutes> },
      { path: 'notifications', element: <ProtectedRoutes><Notifications /> </ProtectedRoutes> },
      { path: 'profile', element: <ProtectedRoutes><Profile /> </ProtectedRoutes> },
      { path: 'post-details/:postId', element: <ProtectedRoutes><PostDetails /> </ProtectedRoutes> },
       { path: 'saved', element: <ProtectedRoutes><SavedPosts /> </ProtectedRoutes> },
       { path: 'myPosts', element: <ProtectedRoutes><MyPosts /> </ProtectedRoutes> },
       
{ path: "profile/:userId", element: <ProtectedRoutes><UserProfile /> </ProtectedRoutes> },
{path:"settings", element:<ProtectedRoutes><Settings /></ProtectedRoutes>},

      { path: '*', element: <NotFound /> }

    ]
  },



])


const queryClient = new QueryClient()

function App() {

  return (
    <>

      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools />
        <AuthContextProvider>
          <HeroUIProvider>
            

              <RouterProvider router={routes} />
              <Toaster />
              <div className='bg-red-400 fixed bottom-1.5 right-0 '>
                {/* <Online><RiWifiOffLine className='inline text-green-700 ' size={20}/>Only shown offline (surprise!)</Online> */}
              </div>

            


          </HeroUIProvider>
        </AuthContextProvider>


      </QueryClientProvider>



    </>
  )
}

export default App
