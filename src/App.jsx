import { Routes, Route } from "react-router-dom";

{/* homepages components */}
import Navigation from "./components/navigation/navigation";
import Header from "./components/header/header";
import FooterHome from "./components/footer/footerHome";
import Sidebar from "./components/sidebar/sidebar";
import ShopNavigation from "./components/navigation/ShopNav";

{/* homepages import */}
import { Home } from './pages/Home';

{/* dashboardpage import */}
import DashboardPage from "./pages/dashboard";

{/* Shop page import */ }
import ShopPages from "./pages/shop";
import { newArrivals, trending, featured, categories } from "./data/shopdata";
{/* Shop Page components */ }
import ShopHeader1 from "./components/header/ShopHeader";


{/* images import */ }
import images from "./assets/images";



function Homepage() {

  const tips = [
    {
      title: "Buying Tips",
      description: "Choose active guppies with bright colors and no torn fins.",
      image: images.BuyTips,
    },
    {
      title: "Care Guide",
      description: "Keep clean water, proper filtration, and balanced feeding.",
      image: images.groomingTip,
    },
    {
      title: "Picking Tips",
      description: "Look for healthy swimming behavior and symmetrical tails.",
      image: images.pickingTip,
    },
  ];

  const story = {
    title: "Getting to Know Guppy Secrets",
    description1:
      "Guppies are one of the most popular aquarium fish because of their vibrant colors.",
    description2:
      "Originally discovered in South America, guppies quickly became a favorite among aquarists.",
    description3:
      "At Guppy Haven we carefully breed and select guppies to ensure vibrant colors and healthy genetics.",
    image: images.guppyStory,
  };

  const features = [
  {
    image: images.Variants,
    title: "Vibrant Colors",
    description: "Our guppies are known for their stunning colors and unique patterns."
  },
  {
    image: images.HealthyBreeding,
    title: "Healthy Breeding",
    description: "Raised in clean tanks with proper nutrition and care."
  },
  {
    image: images.PerfectAquarium,
    title: "Perfect for Aquariums",
    description: "Ideal fish for beginner and experienced aquarists."
  }
  ];
  
  const contactImages = [
  {
    image: images.ContactUsPics,
    alt: "1"
    }
    
    
];

  return (
    <>
      <Navigation />
      <Header />
      <Home tips={tips} story={story} features={features} contactImages={contactImages} />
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