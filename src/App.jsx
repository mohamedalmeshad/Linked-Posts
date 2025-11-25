import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import MainLayout from './Layouts/MainLayout'
import AuthLayout from './Layouts/AuthLayout'
import FeedPage from './Pages/FeedPage'
import PostDetails from './Pages/PostDetails'
import Profile from './Pages/Profile'
import Login from './Pages/Login'
import Register from './Pages/Register'
import NotFound from './Pages/NotFound'
import ProtectedRoute from './Components/ProtectedRoute'
import AuthProtectedRoute from './Components/AuthProtectedRoute'

function App() {
  const routers= createBrowserRouter([
    {path:'',element:<MainLayout/>,children:[
      {index:true,element:<ProtectedRoute><FeedPage/></ProtectedRoute>},
      {path:'post-details/:id',element:<ProtectedRoute><PostDetails/></ProtectedRoute>},
      {path:'profile',element:<ProtectedRoute><Profile/></ProtectedRoute>},
      {path:'*',element:<NotFound/>}
    ]},
    {path:'/',element:<AuthLayout/>,children:[
      {path:'login',element:<AuthProtectedRoute><Login/></AuthProtectedRoute>},
      {path:'register',element:<AuthProtectedRoute><Register/></AuthProtectedRoute>}
    ]},
  ])
  return <>
    <RouterProvider router={routers}></RouterProvider>
  </>
}

export default App
