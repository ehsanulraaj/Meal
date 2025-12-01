// src/pages/MealsPage.jsx
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function MealsPage() {
  const { categoryName } = useParams();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(
            categoryName
          )}`
        );
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await res.json();
        setMeals(data.meals || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load meals. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMeals();
  }, [categoryName]);

  return (
    <div className="container">
      <div className="row pt-3 mb-3">
        <div className="col-12 d-flex justify-content-between align-items-center">
          <h2 className="mb-0">Meals in {categoryName}</h2>
          <Link className="btn btn-link" to="/">
            &larr; Back to Categories
          </Link>
        </div>
      </div>

      {loading && <div>Loading meals...</div>}
      {error && <div className="text-danger">{error}</div>}

      <div className="row">
        {meals.map((meal) => (
          <div className="col-md-4 mb-4" key={meal.idMeal}>
            <div className="card h-100 shadow-sm">
              <img
                src={meal.strMealThumb}
                className="card-img-top"
                alt={meal.strMeal}
              />
              <div className="card-body">
                <h5 className="card-title">{meal.strMeal}</h5>
              </div>
            </div>
          </div>
        ))}

        {!loading && !error && meals.length === 0 && (
          <div className="col-12">
            <p>No meals found for this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MealsPage;
