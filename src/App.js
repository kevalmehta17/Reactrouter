import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
} from "react-router-dom";
import HomePage from "./pages/HomePage.js";
import Product from "./pages/Product.js";
import RootLayout from "./pages/Root.js";
import ErrorPage from "./pages/Error.js";
import ProductDetail from "./pages/ProductDetail.js";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/products", element: <Product /> },
      {path : "/products/:productId", element : <ProductDetail />}
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

// const routerDefinition = createRoutesFromElements(
//   <Route>
//     <Route path="/" element={<HomePage />} />
//     <Route path="/products" element={<Product />} />
//     <Route path="/about" element={<h1>About Page</h1>} />
//   </Route>
// )
// const router = createBrowserRouter(routerDefinition)
