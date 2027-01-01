import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { adresser } from "./ruter/adresser";

const ruter = createBrowserRouter(adresser);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={ruter} />
  </React.StrictMode>,
)
