import { createContext, useEffect, useState } from "react";
import { getData } from "../services/api";

export const AppContext = createContext();

function AppProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getData().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  return (
    <AppContext.Provider value={{ products, loading }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppProvider;