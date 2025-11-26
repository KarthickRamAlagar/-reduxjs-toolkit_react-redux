import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import UserPage from "./pages/UserPage/UserPage";
import App from "./App";
import PageNotFound from "./pages/PageNotFound";
import { Provider } from "react-redux";
import UserFetch from "./pages/FetchedUsers/UserFetch";

import store, { persistor } from "./store/store";
import { PersistGate } from "redux-persist/integration/react";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <PageNotFound />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/users", element: <UserPage /> },
      { path: "/fetchedUsers", element: <UserFetch /> },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <PersistGate
      loading={<h2>Loading persisted state...</h2>}
      persistor={persistor}
    >
      <RouterProvider router={router} />
    </PersistGate>
  </Provider>
);
