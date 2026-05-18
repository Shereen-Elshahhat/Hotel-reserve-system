import { createBrowserRouter, Navigate } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout/AuthLayout";
import UserHome from "../features/User/UserHome/UserHome";
import Login from "../features/Auth/Login/Login";
import Register from "../features/Auth/Register/Register";
import ForgetPass from "../features/Auth/ForgetPass/ForgetPass";
import ChangePass from "../features/Auth/ChangePass/ChangePass";
import MasterLayout from "../layouts/MasterLayout/MasterLayout";
import Home from "../features/Admin/Home/Home";
import Users from "../features/Admin/Users/Users";
import Rooms from "../features/Admin/Rooms/Rooms";
import Ads from "../features/Admin/Ads/Ads";
import Facilities from "../features/Admin/Facilities/Facilities";
import ResetPass from "../features/Auth/ResetPass/ResetPass";
import AddNewRoom from "../features/Admin/Rooms/AddNewRoom/AddNewRoom";
import AddNewAds from "../features/Admin/Ads/AddNewAds/AddNewAds";
import AddNewFasility from "../features/Admin/Facilities/AddNewFacility/AddNewFacility";
import UserMasterLayout from "../layouts/UserMasterLayout/UserMasterLayout";
import ExplorePage from "../Pages/ExplorePage/ExplorePage";
import FavoritePage from "../Pages/FavoritePage/FavoritePage";
import Profile from "../features/User/Ui/Profile/Profile";
import NotFound from "../Common/Components/NotFound";
import ProtectedRoute from "../Common/Components/ProtectedRoute";
 
export const router = createBrowserRouter([
    {
        path:"/",
        element:<UserMasterLayout/>,
        children:[
            {index:true,element:<UserHome/>},///landing page
        ]
    },
    {
        path:"/auth",
        element:<AuthLayout/>,
        children:[
            {path:"login",element:<Login/>},
            {path:"register",element:<Register/>},
            {path:"forget-password",element:<ForgetPass/>},
            {path:"change-password",element:<ChangePass/>},
            {path:"reset-password",element:<ResetPass/>},
        ]
    },
    {
        path:"/admin",
        element:<ProtectedRoute><MasterLayout/></ProtectedRoute>,
        children:[
            {index:true,element:<Navigate to="Home" replace/>},
            // {index:true,element:<Home/>},
            {path:"home",element:<Home/>},
            {path:"users",element:<Users />},
            {path:"rooms",element:<Rooms/>},
            {path:"rooms/add-room",element:<AddNewRoom/>},
            {path:"ads",element:<Ads/>},
            {path:"ads/add-ad",element:<AddNewAds/>},
            {path:"facilities",element:<Facilities/>},
            {path:"facilities/add-facility",element:<AddNewFasility/>},
        ]
    },
    {
        path:"/user",
        element:<UserMasterLayout/>,
        children:[
            {index: true,element:<UserHome/>},
            {path:"home",element:<UserHome/>},
            {
                element:<ProtectedRoute/>,
                children:[
                    {path:"explore",element:<ExplorePage/>},
                    {path:"favs",element:<FavoritePage/>},
                    {path:"booking-details/:bookingId",element:<AddNewAds/>},
                    {path:"profile",element:<Profile/>}
                ]
            } 
        ]
    },
    {  path:"*",element: <NotFound/> }
])