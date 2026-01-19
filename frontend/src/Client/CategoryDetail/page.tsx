import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

interface Category {
  _id: string;
  name: string;
  parentId?: string | null;
  description?: string;
  image?: string;
  parent?: {
    _id: string;
    name: string;
  };
  subcategories?: Category[];
}

export default function CategoryDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [category, setCategory] = useState<Category | null>(null);
  const [subcategories, setSubcategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      fetchCategoryDetails();
    }
  }, [id]);

  const fetchCategoryDetails = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`http://localhost:5000/api/categories/${id}`);
      setCategory(res.data);
      setSubcategories(res.data.subcategories || []);
    } catch (error) {
      console.error("Error fetching category:", error);
      alert("Category not found");
      navigate("/catalog");
    } finally {
      setLoading(false);
    }
  };

  const handleSubcategoryClick = (subcategoryId: string) => {
    navigate(`/category/${subcategoryId}`);
  };

  const handleViewProducts = () => {
    if (id) {
      navigate(`/products/${id}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Loading category details...</p>
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 text-lg">Category not found</p>
          <button
            onClick={() => navigate("/catalog")}
            className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
          >
            Back to Catalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <button
              onClick={() => navigate("/catalog")}
              className="hover:text-indigo-600"
            >
              Catalog
            </button>
            {category.parent && (
              <>
                <span>/</span>
                <button
                  onClick={() => navigate(`/category/${category.parent?._id}`)}
                  className="hover:text-indigo-600"
                >
                  {category.parent.name}
                </button>
              </>
            )}
            <span>/</span>
            <span className="text-gray-900 font-medium">{category.name}</span>
          </div>
        </nav>

        {/* Category Header */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="md:flex">
            {category.image ? (
              <div className="md:w-1/2 h-64 md:h-auto bg-gray-200">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            ) : (
              <div className="md:w-1/2 h-64 md:h-auto bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-6xl font-bold">
                  {category.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            
            <div className="md:w-1/2 p-8">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {category.name}
              </h1>
              {category.description && (
                <p className="text-gray-600 text-lg mb-6">
                  {category.description}
                </p>
              )}
              {category.parent && (
                <div className="mb-4">
                  <span className="text-sm text-gray-500">Parent Category: </span>
                  <button
                    onClick={() => navigate(`/category/${category.parent?._id}`)}
                    className="text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    {category.parent.name}
                  </button>
                </div>
              )}
              <button
                onClick={() => navigate(`/products/${id}`)}
                className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition"
              >
                View Products →
              </button>
            </div>
          </div>
        </div>

        {/* Subcategories */}
        {subcategories.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Subcategories
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {subcategories.map((subcategory) => (
                <div
                  key={subcategory._id}
                  onClick={() => handleSubcategoryClick(subcategory._id)}
                  className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  {subcategory.image ? (
                    <div className="h-40 bg-gray-200 overflow-hidden">
                      <img
                        src={subcategory.image}
                        alt={subcategory.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    </div>
                  ) : (
                    <div className="h-40 bg-gradient-to-br from-indigo-400 to-purple-500 flex items-center justify-center">
                      <span className="text-white text-3xl font-bold">
                        {subcategory.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {subcategory.name}
                    </h3>
                    {subcategory.description && (
                      <p className="text-gray-600 text-sm line-clamp-2 mb-2">
                        {subcategory.description}
                      </p>
                    )}
                    <span className="text-indigo-600 font-medium text-sm hover:text-indigo-800">
                      Explore →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Back Button */}
        <div className="mt-8">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition"
          >
            ← Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
