import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./features/auth/pages/LoginPage";
import ProductsPage from "./features/products/pages/ProductsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProductsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;