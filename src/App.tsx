import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { FeaturedCategories } from "./components/FeaturedCategories";
import { ProcessSection } from "./components/ProcessSection";
import { ExploreCities } from "./components/ExploreCities";
import { DiscoverPlaces } from "./components/DiscoverPlaces";
import { TestimonialSection } from "./components/TestimonialSection";
import { BlogSection } from "./components/BlogSection";
import { Footer } from "./components/Footer";
import { SignInPage } from "./pages/SignInPage";
import { SignUpPage } from "./pages/SignUpPage";
import { ListingsPage } from "./pages/ListingsPage";
import { PlacesPage } from "./pages/PlacesPage";
import { BlogPage, ContactPage } from "./pages/BlogAndContactPage";
import { DashboardPage } from "./pages/Dashboard";
import { useAuth } from "./context/useAuth";

// Protected Route Component
function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  // if (!isAuthenticated) {
  //   return <Navigate to="/signin" replace />;
  // }
  return <>{children}</>;
}

export default function App() {
  return (
    
    <Router>
     
        <Routes>
        
            <Route path="/signin" element={<SignInPage />} />
            <Route path="/signup" element={<SignUpPage />} />
               <Route path="/" element={
              <>
                <Navbar />
                <HeroSection />
                <FeaturedCategories />
                <ProcessSection />
                <ExploreCities />
                <DiscoverPlaces />
                <TestimonialSection />
                <BlogSection />
                <Footer />
              </>
            } />

            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <DashboardPage />
                </ProtectedRoute>
              } />
            <Route path="/" element={
              <>
                <Navbar />
                <HeroSection />
                <FeaturedCategories />
                <ProcessSection />
                <ExploreCities />
                <DiscoverPlaces />
                <TestimonialSection />
                <BlogSection />
                <Footer />
              </>
            } />
            <Route path="/listings" element={
              <>
                <Navbar />
                <ListingsPage />
                <Footer />
              </>
            } />
            <Route path="/places" element={
              <>
                <Navbar />
                <PlacesPage />
                <Footer />
              </>
            } />
            <Route path="/blog" element={
              <>
                <Navbar />
                <BlogPage />
                <Footer />
              </>
            } />
            <Route path="/contact" element={
              <>
                <Navbar />
                <ContactPage />
                <Footer />
              </>
            } />
          </Routes>
      </Router>
    
  );
}
