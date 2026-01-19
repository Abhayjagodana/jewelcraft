import { useEffect, useState } from "react";
import axios from "axios";

// ✅ Step 1: Define Category type
interface Category {
  _id: string;
  name: string;
}

export default function Categories() {
  // ✅ Step 2: Use typed state
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    axios
      .get<Category[]>("http://localhost:5000/api/categories")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>Client - Categories</h2>

      <div style={{ display: "flex", gap: 10 }}>
        {categories.map((cat) => (
          <div
            key={cat._id}
            style={{ border: "1px solid #ccc", padding: 10 }}
          >
            {cat.name}
          </div>
        ))}
      </div>
    </div>
  );
}
