// src/pages/CategoryPage.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

function CategoryPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/categories.php"
      );
      if (!res.ok) {
        throw new Error("Network response was not ok");
      }
      const data = await res.json();
      setCategories(data.categories || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load meal categories. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row pt-3">
        <div className="col-12">
          <button
            className="btn btn-primary"
            onClick={fetchCategories}
          >
            View Meal Categories
          </button>
        </div>
      </div>

      {loading && (
        <div className="row my-4">
          <div className="col-12">Loading categories...</div>
        </div>
      )}

      {error && (
        <div className="row my-4">
          <div className="col-12 text-danger">{error}</div>
        </div>
      )}

      <div className="mt-3">
        {categories.map((cat) => (
          <div
            className="row my-4 shadow-sm bg-white py-3"
            key={cat.idCategory}
          >
            <div className="col-3 mb-3">
              <img
                src={cat.strCategoryThumb}
                className="w-100"
                alt={cat.strCategory}
              />
            </div>
            <div className="col-9 p-2">
              <h2>{cat.strCategory}</h2>
              <p>{cat.strCategoryDescription}</p>

              <Link
                className="bi-arrow-right-circle text-decoration-none"
                to={`/category/${encodeURIComponent(cat.strCategory)}`}
              >
                {" "}
                View Foods
              </Link>
            </div>
          </div>
        ))}

        {/* If nothing has been loaded yet, you can optionally keep a hint/example */}
        {categories.length === 0 && !loading && !error && (
          <div className="row my-4 shadow-sm bg-white py-3">
            <div className="col-12">
              <p className="text-muted">
                Click &quot;View Meal Categories&quot; to load categories.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CategoryPage;
