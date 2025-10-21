import { Routes, Route, useLocation } from "react-router-dom";
import NavbarComponent from "./components/NavbarComponent";
import LoginPage from "./pages/LandingPage/LoginPage";
import RegisterPage from "./pages/LandingPage/RegisterPage";
import HomePage from "./pages/LandingPage/HomePage";
import PropertyPage from "./pages/LandingPage/PropertyPage";
import TestimonialPage from "./pages/LandingPage/TestimonialPage";
import FaqPage from "./pages/LandingPage/FaqPage";
import FooterComponent from "./components/FooterComponent";
import DetailProperty from "./pages/LandingPage/DetailProperty";
import UserListPage from "./pages/LandingPage/UserlistPage";
import ProfilePage from "./pages/LandingPage/ProfilePage";
import InvoicePage from "./pages/LandingPage/InvoicePage";
import AddProperty from "./pages/LandingPage/AddProperty";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PropertyListPage from "./pages/LandingPage/PropertyListPage";

function App() {
  const location = useLocation();
  const noNavbarRoutes = ["/login", "/register"];

  return (
    <AuthProvider>
      {!noNavbarRoutes.includes(location.pathname) && <NavbarComponent />}
      <Routes>
        <Route path="/AddProperty" element={<AddProperty />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/" element={<HomePage />} />
        <Route path="/property" element={<PropertyPage />} />
        <Route path="/detail/:id" element={<DetailProperty />} />
        <Route path="/testimonial" element={<TestimonialPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/buyers" element={<InvoicePage />} />

        <Route element={<ProtectedRoute roles={["2", "4"]} />}>
          <Route path="/userlist" element={<UserListPage />} />
        </Route>
        <Route element={<ProtectedRoute roles={["3"]} />}>
          <Route path="/list-property" element={<PropertyListPage />} />
        </Route>
        <Route element={<ProtectedRoute roles={["4"]} />}>
          <Route path="/owners" element={<UserListPage />} />
        </Route>
      </Routes>
      {!noNavbarRoutes.includes(location.pathname) && <FooterComponent/>}
    </AuthProvider>
  );
}

export default App;
{
  /* <Route path="/team" Component={OurTeamPage}/> */
}
