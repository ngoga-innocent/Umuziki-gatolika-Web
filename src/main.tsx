import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import { Provider } from "react-redux";
import { store } from "./store";
import "./index.css";
import { AppProvider } from "./utils/AppContext";
import {HelmetProvider} from "react-helmet-async";
import { ToastContainer } from "react-toastify";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HelmetProvider>
    <AppProvider>
      <Provider store={store}>
        <ToastContainer />
        <App />
      </Provider>
    </AppProvider>
    </HelmetProvider>
  </React.StrictMode>
);
