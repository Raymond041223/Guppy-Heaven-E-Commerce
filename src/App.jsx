import { Routes, Route } from "react-router-dom";
{/* pages import */}
import { Home, ShopPages, DashboardPage } from "./pages";

{/* homepages components */ }
import { Navigation, Header, FooterHome } from "./components";

{/* shop components */ }
import { ShopNavigation, ShopHeader1, Sidebar } from "./components";

{/* shop Data */ }
import { newArrivals, trending, featured, categories } from "./Data/shopdata";

{/* Home components */ }
import { tips, story, features, contactImages } from "./Data/homedata";


function Homepage() {
  return (
    <>
      <Navigation />
      <Header />
      <Home
        tips={tips}
        story={story}
        features={features}
        contactImages={contactImages}
      />
      <FooterHome />
    </>
  );
}

function AdminDashboard() {
  return (
    <>
      <Navigation />
      <DashboardPage />
      <Sidebar />
      <FooterHome />
    </>
  );
}

function ShoppingPages() {
  return (
    <>
      <ShopNavigation />
      <ShopHeader1 />

      <ShopPages
        newArrivals={newArrivals}
        trending={trending}
        featured={featured}
        categories={categories}
      />

      <FooterHome />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/Homepages" element={<Homepage />} />
      <Route path="/dashboardpages" element={<AdminDashboard />} />
      <Route path="/Shop" element={<ShoppingPages />} />
    </Routes>
    
  );
}

export default App; 