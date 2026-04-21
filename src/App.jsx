import React from "react";
import AppRoutes from "./routes/AppRoutes";
import "./global.scss";
import AppProvider from "./context/ContextApi"

const App = () => {
  return (
    <div>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </div>
  );
};

export default App;
