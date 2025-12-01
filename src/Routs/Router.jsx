import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root";
import Homepage from "../Pages/Home/Homepage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
     {
      index: true,
      Component: Homepage,
    }
    ]
  },
]);

export default router;