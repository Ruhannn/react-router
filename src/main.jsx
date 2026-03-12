import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Layout from "./Layout.jsx";
import User from "./components/User.jsx";
import axios from "axios";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        path: "/",
        element: <App />,
        loader: async () => {
          const res = await axios.get("https://dummyjson.com/posts");
          return res.data;
        },
      },
      {
        path: "about",
        element: <h1>About</h1>,
      },
      {
        path: "post",
        element: <h1>Post</h1>,
      },
      {
        path: "user",
        element: <h1>User</h1>,
      },
      {
        path: "search",
        element: <h1>Search</h1>,
      },
      {
        path: "login",
        element: <h1>Login</h1>,
      },
      {
        path: "user/:id",
        element: <User />,
        // loader: async ({ params }) => {
        //   const res = await axios.get(
        //     `https://dummyjson.com/user/${params.id}`,
        //   );
        //   return res.data;
        // },
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
