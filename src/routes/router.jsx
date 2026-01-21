import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import AllApps from "../pages/AllApps";
import Installations from "../pages/Installations";
import NotFound from "../pages/NotFound";

import gamesData from "../data/games.json";
import GameDetails from "../pages/GameDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import PrivateRoute from "./PrivateRoute";
import Profile from "../pages/Profile";
import UpdateInfo from "../pages/UpdateInfo";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },

      // ✅ rename routes
      { path: "games", element:
        <PrivateRoute>
            <AllApps gamesData={gamesData} />
        </PrivateRoute>
     },
      { path: "installations" ,element: 
        <PrivateRoute>
            <Installations /> 
        </PrivateRoute>
    },
      
      {
        path: "games/:id",
        element: (
          <PrivateRoute>
            <GameDetails />
          </PrivateRoute>
        ),
      },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      {
  path: "/my-profile",
  element: (
    <PrivateRoute>
      <Profile />
    </PrivateRoute>
  ),
},
{
  path: "/update-info",
  element: (
    <PrivateRoute>
      <UpdateInfo />
    </PrivateRoute>
  ),
},
      { path: "/forgot-password", element: <ForgotPassword /> },
    ],
  },
]);

export default router;
