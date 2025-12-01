// src/App.jsx
import CategoryPage from "./pages/CategoryPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import NavBar from "./NavBar";
import MealsPage from "./pages/MealsPage";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" index={true} element={<CategoryPage />} />
        <Route path="/category/:categoryName" element={<MealsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
