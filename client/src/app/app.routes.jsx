import { createBrowserRouter } from "react-router-dom";
import Register from "../feature/auth/pages/Register";
import Login from "../feature/auth/pages/Login";
import CreateProduct from "../feature/product/pages/CreateProduct";
import Dashboard from "../feature/product/pages/Dashboard";
import Protected from "../feature/auth/components/Protected";

export const route = createBrowserRouter([
    {
        path : "/",
        element : <h1>Hello from routes</h1>
    },
    {
        path : "/register",
        element : <Register />
    },
    {
        path : "/login",
        element : <Login />
    },
    {
        path : "/seller",
        children : [
            {
                path : '/seller/create-product',
                element : <Protected role="seller">
                     <CreateProduct />
                    </Protected>
            },
            {
                path : '/seller/dashboard',
                element : <Protected role="seller"> 
                 <Dashboard />
                </Protected>
            }
        ]
    }
])