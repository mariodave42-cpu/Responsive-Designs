import { createBrowserRouter } from "react-router-dom";
import Layout from "../component/Layout/Layout";
import Homepage from "../page/Homepage";


const MainRouter = createBrowserRouter([
    {
        element:<Layout/>,
        children:[
            {
                index:true,
                element:<Homepage/>
            }
        ]
    }
])

export default MainRouter