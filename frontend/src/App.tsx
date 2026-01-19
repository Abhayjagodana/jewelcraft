import { BrowserRouter, Routes, Route } from "react-router-dom";
import ClientLayout from "./layoutes/ClientLayout";
import AdminLayout from "./layoutes/AdminLayout";
import Categories from "./Admin/Categori";
import AdminCategories from "./Admin/AdminCategory";

import Home from "./Client/page";
import AdminPage from "./Admin/page";
import Catalog from "./Client/Catalog/page";
import CategoryDetail from "./Client/CategoryDetail/page";
import Checkout from "./Client/Checkout/page";
import ProductsPage from "./Client/Products/page";
import ClientDashboard from "./Client/Dashboard/page";
import AdminDashboard from "./Admin/Dashboard/page";
import AdminOrders from "./Admin/Orders/page";
import AdminUsers from "./Admin/Users/page";
import AdminProducts from "./Admin/Products/page";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* CLIENT ROUTES */}
        <Route
          path="/"
          element={
            <ClientLayout>
              <Home />
            </ClientLayout>
          }
        />

        <Route
          path="/catalog"
          element={
            <ClientLayout>
              <Catalog />
            </ClientLayout>
          }
        />

        <Route
          path="/category/:id"
          element={
            <ClientLayout>
              <CategoryDetail />
            </ClientLayout>
          }
        />

        <Route
          path="/products/:categoryId?"
          element={
            <ClientLayout>
              <ProductsPage />
            </ClientLayout>
          }
        />

        <Route
          path="/checkout"
          element={
            <ClientLayout>
              <Checkout />
            </ClientLayout>
          }
        />

        <Route
          path="/dashboard"
          element={
            <ClientLayout>
              <ClientDashboard />
            </ClientLayout>
          }
        />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/categories"
          element={
            <AdminLayout>
              <AdminCategories />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/products"
          element={
            <AdminLayout>
              <AdminProducts />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <AdminLayout>
              <AdminOrders />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/users"
          element={
            <AdminLayout>
              <AdminUsers />
            </AdminLayout>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
