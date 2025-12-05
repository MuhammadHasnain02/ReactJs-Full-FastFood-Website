import { Route, Routes } from "react-router-dom"
// -----------------------------
import DashboardLeftSide from "./DashboardLeftSide";
import DashNavbar from "./DashNavbar";
import DashOverview from "./DashOverview";
import LiveOrders from "./LiveOrders";
import Analytics from "./Analytics";
import Customers from "./Customers";
import DashFooter from "./DashFooter";
import FoodMenu from "./FoodMenu";
import Inventory from "./Inventory";
import OffersPromos from "./OffersPromos";
import OrderHistory from "./OrderHistory";
import Setting from "./Setting";
import TeamStaff from "./TeamStaff";
import NotFound from "../pages/NotFound";

function DashHome() {

  // Profiles (Array of Objects)
  const profiles = [

    {
      id: 1,
      name: "John Doe",
      role: "Frontend Developer",
      email: "john@example.com",
      image: "https://i.pravatar.cc/150?img=1",
    },
    {
      id: 2,
      name: "Emily Carter",
      role: "UI/UX Designer",
      email: "emily@example.com",
      image: "https://i.pravatar.cc/150?img=2",
    },
    {
      id: 3,
      name: "Michael Smith",
      role: "Full-Stack Developer",
      email: "michael@example.com",
      image: "https://i.pravatar.cc/150?img=3",
    },
    {
      id: 4,
      name: "Sophia Lane",
      role: "React Developer",
      email: "sophia@example.com",
      image: "https://i.pravatar.cc/150?img=4",
    },
    {
      id: 5,
      name: "Daniel Gray",
      role: "Backend Engineer",
      email: "daniel@example.com",
      image: "https://i.pravatar.cc/150?img=7",
    },
    {
      id: 6,
      name: "Olivia Wilson",
      role: "Product Designer",
      email: "olivia@example.com",
      image: "https://i.pravatar.cc/150?img=8",
    }

  ];

  // Hobbies
  const hobbies = [

    { 
      name: "Coding", 
      icon: <i className="fas fa-code text-green-500 text-2xl mr-2"></i>,
      description: "I love building amazing web apps." 
    },
    { 
      name: "Cricket", 
      icon: <i className="fas fa-baseball-bat-ball text-yellow-500 text-2xl mr-2"></i>,
      description: "Playing cricket keeps me active." 
    },
    { 
      name: "Gaming", 
      icon: <i className="fas fa-gamepad text-purple-500 text-2xl mr-2"></i>,
      description: "Gaming is my way to relax." 
    },
    { 
      name: "Traveling", 
      icon: <i className="fas fa-plane text-blue-500 text-2xl mr-2"></i>,
      description: "Exploring new places excites me." 
    },
    { 
      name: "Reading", 
      icon: <i className="fas fa-book-open text-indigo-500 text-2xl mr-2"></i>,
      description: "Reading improves knowledge." 
    },
    { 
      name: "Photography", 
      icon: <i className="fas fa-camera text-red-500 text-2xl mr-2"></i>,
      description: "Capturing moments creatively." 
    },

  ];

  return (
    <div className="flex flex-col min-h-screen justify-between">

      <div className="ml-60">
        <DashNavbar />
      </div>
      <DashboardLeftSide />

      <Routes>

        <Route index element={<DashOverview profiles={profiles} hobbies={hobbies} />} />
        <Route path="/liveorders" element={<LiveOrders />} />
        <Route path="/orderhistory" element={<OrderHistory />} />
        <Route path="/foodmenu" element={<FoodMenu />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/offers&promos" element={<OffersPromos />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/team&staff" element={<TeamStaff />} />
        <Route path="/setting" element={<Setting />} />
        <Route path="/*" element={<NotFound />} />

      </Routes>
      
      <DashFooter />

    </div>
  )

}

export default DashHome