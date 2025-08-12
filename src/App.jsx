import React, { useState, useEffect } from 'react';
import {
  Home, List, Info, Mail, Search, SlidersHorizontal, MapPin, DollarSign, Clock, Leaf,
  Bike, Mountain, Plane, Ship, Zap, ArrowRight, Star, User, BookOpen, LogIn, LogOut, CheckCircle, XCircle
} from 'lucide-react';

// Main App Component
function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedActivity, setSelectedActivity] = useState(null);
  const [filters, setFilters] = useState({
    risk: [],
    fitness: [],
    location: '',
    budget: '',
    time: ''
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false); // State for login status
  const [loggedInUser, setLoggedInUser] = useState(''); // State to store logged-in user's name/email
  const [showLoginModal, setShowLoginModal] = useState(false); // State to control login modal visibility

  // Dummy data for activities (replace with actual data from backend)
  const activities = [
    {
      id: 1,
      name: 'Himalayan Trekking Expedition',
      description: 'Explore breathtaking mountain trails and serene landscapes of the Himalayas.',
      image: 'https://placehold.co/400x250/F8D497/2C3E50?text=Trekking',
      risk: 'Medium',
      fitness: 'Intermediate',
      location: 'Uttarakhand',
      budget: 'High',
      time: '5-7 days',
      ecoScore: 90,
      details: "This 7-day trekking expedition takes you through the stunning valleys and peaks of the Indian Himalayas. Ideal for those with moderate trekking experience. Includes accommodation, meals, and experienced guides. Prerequisites: Good physical fitness, age 18+, medical certificate. Safety tips: Always stay with the group, carry sufficient water, be aware of weather changes.",
      prices: [
        { agent: 'Adventure Tours India', price: 18000 },
        { agent: 'Himalayan Expeditions', price: 17500 },
        { agent: 'Summit Seekers', price: 19000 },
      ],
      reviews: [
        { user: 'Rahul K.', rating: 5, comment: 'An unforgettable experience! The views were spectacular and the guides were incredibly knowledgeable.' },
        { user: 'Priya S.', rating: 4, comment: 'Challenging but rewarding. A must-do for nature lovers. Food could be better.' },
        { user: 'Vikram B.', rating: 5, comment: 'Well-organized and truly adventurous. Felt safe throughout the entire journey.' },
      ]
    },
    {
      id: 2,
      name: 'Goa Paragliding Adventure',
      description: 'Soar high above the Goan coastline and enjoy panoramic views of the beaches.',
      image: 'https://placehold.co/400x250/97D4F8/2C3E50?text=Paragliding',
      risk: 'Low',
      fitness: 'Beginner',
      location: 'Goa',
      budget: 'Low',
      time: 'Half Day',
      ecoScore: 85,
      details: "Experience the thrill of tandem paragliding over the beautiful beaches of Goa. No prior experience required. You'll be accompanied by a certified instructor. Prerequisites: Age 12+, weight limit applies. Safety tips: Follow all instructions from your instructor, wear comfortable clothing, no loose items.",
      prices: [
        { agent: 'Goa Skies Adventures', price: 3500 },
        { agent: 'Beach Glide Tours', price: 3200 },
      ],
      reviews: [
        { user: 'Anjali V.', rating: 5, comment: 'Absolutely thrilling! The view from above was mesmerizing. Highly recommend it!' },
        { user: 'Sameer D.', rating: 4, comment: 'Smooth and enjoyable. Instructors were very friendly and made me feel safe.' },
      ]
    },
    {
      id: 3,
      name: 'Rishikesh River Rafting',
      description: 'Navigate thrilling rapids on the Ganges River in the adventure capital, Rishikesh.',
      image: 'https://placehold.co/400x250/97F8D4/2C3E50?text=Rafting',
      risk: 'Medium',
      fitness: 'Beginner',
      location: 'Uttarakhand',
      budget: 'Medium',
      time: 'Full Day',
      ecoScore: 80,
      details: "Enjoy an exhilarating river rafting experience on the holy Ganges. Choose from various stretches suitable for beginners to experienced rafters. All safety gear and trained guides provided. Prerequisites: Age 14+, ability to swim (recommended). Safety tips: Always wear your life jacket, hold onto the rope, listen to your guide's commands.",
      prices: [
        { agent: 'Ganges Raft Expeditions', price: 2500 },
        { agent: 'Rishikesh White Water', price: 2700 },
        { agent: 'River Thrills', price: 2400 },
      ],
      reviews: [
        { user: 'Kiran R.', rating: 5, comment: 'Super fun and exciting! The rapids were a blast, and the team was fantastic.' },
        { user: 'Deepak M.', rating: 4, comment: 'Good value for money. Safety briefing was thorough, and the experience was great.' },
      ]
    },
    {
      id: 4,
      name: 'Scuba Diving in Andaman',
      description: 'Discover the vibrant marine life and coral reefs of the Andaman Islands.',
      image: 'https://placehold.co/400x250/D497F8/2C3E50?text=Scuba+Diving',
      risk: 'Medium',
      fitness: 'Intermediate',
      location: 'Andaman & Nicobar Islands',
      budget: 'High',
      time: '1-2 days',
      ecoScore: 95,
      details: "Dive into the clear waters of the Andaman Sea. PADI certified instructors will guide you through stunning underwater landscapes. Prerequisites: Basic swimming skills, no severe medical conditions. Safety tips: Equalize regularly, never hold your breath, follow your dive master.",
      prices: [
        { agent: 'Andaman Aqua Divers', price: 8000 },
        { agent: 'Coral Reef Adventures', price: 8500 },
      ],
      reviews: [
        { user: 'Meera P.', rating: 5, comment: 'Magical! The underwater world was incredible, saw so many colorful fish.' },
        { user: 'Arjun L.', rating: 5, comment: 'First-time diver and felt completely at ease. Instructor was very patient and clear.' },
      ]
    },
    {
      id: 5,
      name: 'Desert Safari in Rajasthan',
      description: 'Experience the Thar Desert with thrilling jeep safaris and cultural evenings.',
      image: 'https://placehold.co/400x250/F8D497/2C3E50?text=Desert+Safari',
      risk: 'Low',
      fitness: 'Beginner',
      location: 'Rajasthan',
      budget: 'Medium',
      time: 'Full Day',
      ecoScore: 75,
      details: "An exciting desert safari across the dunes of Jaisalmer, followed by a cultural evening with folk music, dance, and traditional Rajasthani dinner. Prerequisites: None. Safety tips: Stay hydrated, wear appropriate clothing for the desert, follow guide instructions.",
      prices: [
        { agent: 'Thar Desert Expeditions', price: 4000 },
        { agent: 'Golden Sands Safaris', price: 4200 },
      ],
      reviews: [
        { user: 'Fatima N.', rating: 4, comment: 'The desert was beautiful, and the cultural show was entertaining. Great experience overall.' },
        { user: 'Imran A.', rating: 3, comment: 'Jeep safari was thrilling, but the food at the camp could be improved.' },
      ]
    },
    {
      id: 6,
      name: 'Bungee Jumping in Lonavala',
      description: 'Take the leap of faith from a thrilling height in the scenic hills of Lonavala.',
      image: 'https://placehold.co/400x250/D4F897/2C3E50?text=Bungee+Jumping',
      risk: 'High',
      fitness: 'Intermediate',
      location: 'Maharashtra',
      budget: 'Medium',
      time: 'Few Hours',
      ecoScore: 70,
      details: "Experience India's highest bungee jumping at Della Adventure Park. Professional setup and highly trained staff ensure maximum safety. Prerequisites: Age 12-45 years, weight 40-110 kg, no heart conditions or major injuries. Safety tips: Listen carefully to the safety briefing, do not jump if feeling unwell.",
      prices: [
        { agent: 'Della Adventures', price: 3000 },
        { agent: 'ThrillJump Lonavala', price: 3100 },
      ],
      reviews: [
        { user: 'Harsh B.', rating: 5, comment: 'Pure adrenaline! Best decision ever. Felt very secure.' },
        { user: 'Nisha C.', rating: 4, comment: 'Scary but exhilarating! Staff was super supportive.' },
      ]
    }
  ];

  // Filter and search logic
  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          activity.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = filters.risk.length === 0 || filters.risk.includes(activity.risk);
    const matchesFitness = filters.fitness.length === 0 || filters.fitness.includes(activity.fitness);
    const matchesLocation = filters.location === '' || activity.location === filters.location;
    const matchesBudget = filters.budget === '' || activity.budget === filters.budget;
    const matchesTime = filters.time === '' || activity.time === filters.time;

    return matchesSearch && matchesRisk && matchesFitness && matchesLocation && matchesBudget && matchesTime;
  });

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
  };

  const handleLoginSuccess = (email) => {
    setIsLoggedIn(true);
    setLoggedInUser(email);
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoggedInUser('');
    setShowLoginModal(false);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return (
          <>
            <HeroSection setSearchTerm={setSearchTerm} />
            <ActivityList
              activities={filteredActivities}
              setSelectedActivity={setSelectedActivity}
              setActivePage={setActivePage}
              filters={filters}
              onApplyFilters={handleApplyFilters}
            />
          </>
        );
      case 'activities':
        return (
          <ActivityList
            activities={filteredActivities}
            setSelectedActivity={setSelectedActivity}
            setActivePage={setActivePage}
            filters={filters}
            onApplyFilters={handleApplyFilters}
          />
        );
      case 'detailedActivity':
        return <DetailedActivityPage activity={selectedActivity} setActivePage={setActivePage} isLoggedIn={isLoggedIn} />;
      case 'about':
        return <AboutUs />;
      case 'contact':
        return <ContactUs />;
      default:
        return <HeroSection setSearchTerm={setSearchTerm} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 font-inter text-gray-800">
      <Navbar setActivePage={setActivePage} isLoggedIn={isLoggedIn} setShowLoginModal={setShowLoginModal} handleLogout={handleLogout} loggedInUser={loggedInUser} />
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <Footer />

      {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} onLoginSuccess={handleLoginSuccess} />}
    </div>
  );
}

// Login Modal Component
const LoginModal = ({ onClose, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage(''); // Clear previous errors

    if (email && password) {
      // Dummy login validation: any non-empty email and password is 'successful'
      onLoginSuccess(email);
    } else {
      setErrorMessage('Please enter both email and password.');
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-75 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <XCircle className="h-6 w-6" />
        </button>
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Login / Signup</h2>
        {errorMessage && (
          <div className="bg-red-100 text-red-800 p-3 rounded-lg mb-4 text-sm text-center">
            {errorMessage}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-gray-700 font-semibold mb-2">Email Address</label>
            <input
              type="email"
              id="login-email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label htmlFor="login-password" className="block text-gray-700 font-semibold mb-2">Password</label>
            <input
              type="password"
              id="login-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="********"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
          >
            <LogIn className="h-5 w-5" /> Login / Create Account
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-6">
          (Note: This is a dummy login. Any non-empty email/password will 'log you in'.)
        </p>
      </div>
    </div>
  );
};

// Navbar Component
const Navbar = ({ setActivePage, isLoggedIn, setShowLoginModal, handleLogout, loggedInUser }) => {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600 cursor-pointer" onClick={() => setActivePage('home')}>
          ThrillQuest
        </div>
        <div className="hidden md:flex space-x-6 items-center">
          <NavItem icon={<Home className="h-5 w-5" />} text="Home" onClick={() => setActivePage('home')} />
          <NavItem icon={<List className="h-5 w-5" />} text="Activities" onClick={() => setActivePage('activities')} />
          <NavItem icon={<Info className="h-5 w-5" />} text="About Us" onClick={() => setActivePage('about')} />
          <NavItem icon={<Mail className="h-5 w-5" />} text="Contact" onClick={() => setActivePage('contact')} />
          {isLoggedIn ? (
            <div className="flex items-center space-x-2 bg-gray-100 rounded-full px-4 py-2 shadow-sm text-gray-700">
              <User className="h-5 w-5 text-blue-600" />
              <span className="font-semibold text-sm">{loggedInUser.split('@')[0]}</span> {/* Display part before @ for brevity */}
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 font-bold py-1 px-3 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm ml-2 transition-colors duration-200"
              >
                <LogOut className="h-4 w-4" /> <span>Logout</span>
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowLoginModal(true)}
              className="flex items-center space-x-2 font-bold py-2 px-4 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-md transition-colors duration-200"
            >
              <LogIn className="h-5 w-5" />
              <span>Login / Signup</span>
            </button>
          )}
        </div>
        <div className="md:hidden">
          {/* Mobile menu button (can be expanded with a dropdown) */}
          <button className="text-gray-600 hover:text-blue-600 focus:outline-none">
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

// NavItem Component for reusability
const NavItem = ({ icon, text, onClick }) => (
  <button
    className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 py-2 px-3 rounded-lg hover:bg-blue-50"
    onClick={onClick}
  >
    {icon}
    <span>{text}</span>
  </button>
);

// Hero Section Component
const HeroSection = ({ setSearchTerm }) => {
  const [localSearchTerm, setLocalSearchTerm] = useState('');

  const handleSearch = () => {
    setSearchTerm(localSearchTerm);
  };

  return (
    <div className="relative bg-blue-600 text-white py-20 px-8 rounded-xl shadow-lg flex flex-col items-center justify-center text-center overflow-hidden mb-12">
      {/* Background shapes for visual appeal */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-700 to-blue-500 opacity-80 z-0 rounded-xl"></div>
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-white opacity-10 rounded-full z-0"></div>
      <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-white opacity-10 rounded-full z-0"></div>

      <div className="relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4 leading-tight">
          Unleash Your Inner Explorer!
        </h1>
        <p className="text-xl md:text-2xl mb-8 opacity-90">
          Your unified guide to adventure sports across India.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center w-full max-w-xl mx-auto space-y-4 sm:space-y-0 sm:space-x-4">
          <input
            type="text"
            placeholder="Search activities, locations..."
            className="w-full p-4 rounded-full text-gray-800 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-300 transition-all duration-300"
            value={localSearchTerm}
            onChange={(e) => setLocalSearchTerm(e.target.value)}
            onKeyPress={(e) => { if (e.key === 'Enter') handleSearch(); }}
          />
          <button
            onClick={handleSearch}
            className="flex items-center justify-center bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold py-4 px-8 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          >
            <Search className="h-5 w-5 mr-2" /> Search
          </button>
        </div>
      </div>
    </div>
  );
};

// Activity Card Component
const ActivityCard = ({ activity, setSelectedActivity, setActivePage }) => {
  const handleClick = () => {
    setSelectedActivity(activity);
    setActivePage('detailedActivity');
  };

  const getIconForActivity = (name) => {
    if (name.toLowerCase().includes('trekking')) return <Mountain className="w-6 h-6 text-blue-600" />;
    if (name.toLowerCase().includes('paragliding')) return <Plane className="w-6 h-6 text-blue-600" />;
    if (name.toLowerCase().includes('rafting')) return <Ship className="w-6 h-6 text-blue-600" />;
    if (name.toLowerCase().includes('diving')) return <Zap className="w-6 h-6 text-blue-600" />;
    if (name.toLowerCase().includes('safari')) return <Bike className="w-6 h-6 text-blue-600" />;
    if (name.toLowerCase().includes('bungee')) return <Zap className="w-6 h-6 text-blue-600" />;
    return <List className="w-6 h-6 text-blue-600" />; // Default icon
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'High': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl">
      <img src={activity.image} alt={activity.name} className="w-full h-48 object-cover" onError={(e)=>{e.target.onerror = null; e.target.src="https://placehold.co/400x250/E2E8F0/64748B?text=No+Image";}} />
      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3 text-gray-900 flex items-center gap-2">
          {getIconForActivity(activity.name)} {activity.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{activity.description}</p>
        <div className="flex flex-wrap gap-2 text-xs mb-4">
          <span className={`px-3 py-1 rounded-full ${getRiskColor(activity.risk)} flex items-center gap-1`}>
            <Zap className="h-3 w-3" /> {activity.risk} Risk
          </span>
          <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full flex items-center gap-1">
            <User className="h-3 w-3" /> {activity.fitness}
          </span>
          <span className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded-full flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {activity.location}
          </span>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full flex items-center gap-1">
            <Leaf className="h-3 w-3" /> Eco-Score: {activity.ecoScore}%
          </span>
        </div>
        <button
          onClick={handleClick}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center gap-2 shadow-md"
        >
          Explore Details <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

// Filter Sidebar Component
const FilterSidebar = ({ filters, onApplyFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const handleCheckboxChange = (category, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [category]: prev[category].includes(value)
        ? prev[category].filter(item => item !== value)
        : [...prev[category], value]
    }));
  };

  const handleSelectChange = (category, value) => {
    setLocalFilters(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleClearFilters = () => {
    setLocalFilters({
      risk: [],
      fitness: [],
      location: '',
      budget: '',
      time: ''
    });
    onApplyFilters({
      risk: [],
      fitness: [],
      location: '',
      budget: '',
      time: ''
    });
  };

  return (
    <div className="w-full md:w-64 bg-white p-6 rounded-lg shadow-xl sticky top-24 md:mr-6 mb-8 md:mb-0 h-fit">
      <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        <SlidersHorizontal className="h-6 w-6" /> Filters
      </h2>

      {/* Risk Level */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-gray-700 mb-3">Risk Level</h3>
        {['Low', 'Medium', 'High'].map(risk => (
          <label key={risk} className="flex items-center mb-2 text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
              checked={localFilters.risk.includes(risk)}
              onChange={() => handleCheckboxChange('risk', risk)}
            />
            <span className="ml-3">{risk}</span>
          </label>
        ))}
      </div>

      {/* Fitness Level */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-gray-700 mb-3">Fitness Level</h3>
        {['Beginner', 'Intermediate', 'Advanced'].map(fitness => (
          <label key={fitness} className="flex items-center mb-2 text-gray-600 cursor-pointer">
            <input
              type="checkbox"
              className="form-checkbox h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
              checked={localFilters.fitness.includes(fitness)}
              onChange={() => handleCheckboxChange('fitness', fitness)}
            />
            <span className="ml-3">{fitness}</span>
          </label>
        ))}
      </div>

      {/* Location */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-gray-700 mb-3">Location</h3>
        <select
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-700"
          value={localFilters.location}
          onChange={(e) => handleSelectChange('location', e.target.value)}
        >
          <option value="">Any Location</option>
          <option value="Uttarakhand">Uttarakhand</option>
          <option value="Goa">Goa</option>
          <option value="Andaman & Nicobar Islands">Andaman & Nicobar Islands</option>
          <option value="Rajasthan">Rajasthan</option>
          <option value="Maharashtra">Maharashtra</option>
        </select>
      </div>

      {/* Budget */}
      <div className="mb-6">
        <h3 className="font-semibold text-lg text-gray-700 mb-3">Budget</h3>
        <select
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-700"
          value={localFilters.budget}
          onChange={(e) => handleSelectChange('budget', e.target.value)}
        >
          <option value="">Any Budget</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>
      </div>

      {/* Time */}
      <div className="mb-8">
        <h3 className="font-semibold text-lg text-gray-700 mb-3">Time Commitment</h3>
        <select
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-700"
          value={localFilters.time}
          onChange={(e) => handleSelectChange('time', e.target.value)}
        >
          <option value="">Any Time</option>
          <option value="Half Day">Half Day</option>
          <option value="Full Day">Full Day</option>
          <option value="1-2 days">1-2 days</option>
          <option value="5-7 days">5-7 days</option>
        </select>
      </div>

      <div className="flex flex-col space-y-4">
        <button
          onClick={() => onApplyFilters(localFilters)}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors duration-200 shadow-md flex items-center justify-center gap-2"
        >
          Apply Filters
        </button>
        <button
          onClick={handleClearFilters}
          className="w-full bg-gray-200 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-300 transition-colors duration-200 flex items-center justify-center gap-2"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
};

// Activity List Component
const ActivityList = ({ activities, setSelectedActivity, setActivePage, filters, onApplyFilters }) => {
  return (
    <div className="flex flex-col md:flex-row gap-8">
      <FilterSidebar filters={filters} onApplyFilters={onApplyFilters} />
      <div className="flex-1">
        <h2 className="text-3xl font-bold text-gray-800 mb-8">Discover Your Next Adventure</h2>
        {activities.length === 0 ? (
          <div className="bg-white p-8 rounded-lg shadow-xl text-center text-gray-600">
            <p className="text-lg">No activities found matching your filters. Try adjusting them!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map(activity => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                setSelectedActivity={setSelectedActivity}
                setActivePage={setActivePage}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Star Rating Component for reviews
const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <Star
        key={i}
        className={`h-4 w-4 ${i <= rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    );
  }
  return <div className="flex">{stars}</div>;
};

// Detailed Activity Page Component
const DetailedActivityPage = ({ activity, setActivePage, isLoggedIn }) => {
  const [message, setMessage] = useState('');
  const [activeSubPage, setActiveSubPage] = useState('details'); // 'details', 'prices', 'booking', 'reviews', 'ai-plan'

  // Booking Form State
  const [bookingDetails, setBookingDetails] = useState({
    name: '',
    email: '',
    phone: '',
    participants: 1,
    date: ''
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Function to show a temporary message
  const showTemporaryMessage = (msg) => {
    setMessage(msg);
    const timeoutId = setTimeout(() => {
      setMessage('');
    }, 3000); // Message disappears after 3 seconds

    // Clear timeout if component unmounts or message changes
    return () => clearTimeout(timeoutId);
  };

  const handleBookingChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails(prev => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (isLoggedIn) {
      // Dummy booking logic
      console.log('Booking details:', bookingDetails);
      setBookingConfirmed(true);
      showTemporaryMessage('Booking initiated! Redirecting to confirmation...');
      setTimeout(() => {
        setActiveSubPage('booking-confirmation');
      }, 1000); // Simulate brief processing time
    } else {
      showTemporaryMessage('Please login to complete your booking!');
    }
  };

  if (!activity) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-xl text-center text-gray-600">
        <p className="text-lg">No activity selected. Please go back and choose one.</p>
        <button
          onClick={() => setActivePage('activities')}
          className="mt-6 bg-blue-600 text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-700 transition-colors duration-200 shadow-md"
        >
          Back to Activities
        </button>
      </div>
    );
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'High': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-4xl mx-auto">
      <button
        onClick={() => setActivePage('activities')}
        className="flex items-center text-blue-600 hover:text-blue-800 mb-6 font-semibold"
      >
        <ArrowRight className="h-4 w-4 rotate-180 mr-2" /> Back to Activities
      </button>

      {/* Tabs for sub-pages */}
      <div className="mb-8 border-b border-gray-200">
        <div className="flex -mb-px space-x-8">
          <button
            className={`py-2 px-4 text-sm font-medium border-b-2 ${activeSubPage === 'details' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            onClick={() => setActiveSubPage('details')}
          >
            Overview
          </button>
          <button
            className={`py-2 px-4 text-sm font-medium border-b-2 ${activeSubPage === 'prices' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            onClick={() => setActiveSubPage('prices')}
          >
            Prices
          </button>
          <button
            className={`py-2 px-4 text-sm font-medium border-b-2 ${activeSubPage === 'booking' || activeSubPage === 'booking-confirmation' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            onClick={() => setActiveSubPage('booking')}
          >
            Book Now
          </button>
          <button
            className={`py-2 px-4 text-sm font-medium border-b-2 ${activeSubPage === 'reviews' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            onClick={() => setActiveSubPage('reviews')}
          >
            Reviews
          </button>
          <button
            className={`py-2 px-4 text-sm font-medium border-b-2 ${activeSubPage === 'ai-plan' ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}
            onClick={() => {
              if (isLoggedIn) {
                showTemporaryMessage('Generating personalized itinerary... (Dummy action)');
                setActiveSubPage('ai-plan');
              } else {
                showTemporaryMessage('Please login to use AI itinerary planning!');
              }
            }}
          >
            AI Itinerary
          </button>
        </div>
      </div>

      {message && (
        <div className="bg-blue-100 text-blue-800 p-3 rounded-lg mb-4 text-center font-semibold animate-fade-in-out">
          {message}
        </div>
      )}

      {activeSubPage === 'details' && (
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/2">
            <img
              src={activity.image}
              alt={activity.name}
              className="w-full h-80 object-cover rounded-lg shadow-md"
              onError={(e)=>{e.target.onerror = null; e.target.src="https://placehold.co/600x400/E2E8F0/64748B?text=No+Image";}}
            />
          </div>
          <div className="md:w-1/2">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">{activity.name}</h1>
            <p className="text-gray-700 text-lg mb-6">{activity.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <span className={`px-4 py-2 rounded-full ${getRiskColor(activity.risk)} flex items-center gap-2 font-medium`}>
                <Zap className="h-5 w-5" /> Risk Level: {activity.risk}
              </span>
              <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full flex items-center gap-2 font-medium">
                <User className="h-5 w-5" /> Fitness: {activity.fitness}
              </span>
              <span className="px-4 py-2 bg-cyan-100 text-cyan-700 rounded-full flex items-center gap-2 font-medium">
                <MapPin className="h-5 w-5" /> Location: {activity.location}
              </span>
              <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full flex items-center gap-2 font-medium">
                <Leaf className="h-5 w-5" /> Eco-Score: {activity.ecoScore}%
              </span>
              <span className="px-4 py-2 bg-pink-100 text-pink-700 rounded-full flex items-center gap-2 font-medium">
                <DollarSign className="h-5 w-5" /> Budget: {activity.budget}
              </span>
              <span className="px-4 py-2 bg-orange-100 text-orange-700 rounded-full flex items-center gap-2 font-medium">
                <Clock className="h-5 w-5" /> Duration: {activity.time}
              </span>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg mb-6 shadow-inner">
              <h3 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2"><BookOpen className="h-5 w-5"/> Activity Details</h3>
              <p className="text-gray-700 leading-relaxed whitespace-pre-line">{activity.details}</p>
            </div>
          </div>
        </div>
      )}

      {activeSubPage === 'prices' && (
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <DollarSign className="h-8 w-8 text-blue-600" /> Price Comparison
          </h2>
          {activity.prices && activity.prices.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="min-w-full bg-white border border-gray-200 rounded-lg shadow-md">
                <thead>
                  <tr className="bg-blue-50 text-blue-700 uppercase text-sm leading-normal">
                    <th className="py-3 px-6 text-left">Agent</th>
                    <th className="py-3 px-6 text-left">Price (INR)</th>
                    <th className="py-3 px-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600 text-sm font-light">
                  {activity.prices.sort((a, b) => a.price - b.price).map((item, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-6 text-left whitespace-nowrap">{item.agent}</td>
                      <td className="py-3 px-6 text-left">₹{item.price.toLocaleString()}</td>
                      <td className="py-3 px-6 text-center">
                        <button
                          onClick={() => {
                            setActiveSubPage('booking');
                            showTemporaryMessage(`Selected ${item.agent} for booking.`);
                          }}
                          className="bg-green-500 text-white px-4 py-2 rounded-md text-xs font-semibold hover:bg-green-600 transition-colors"
                        >
                          Book with this Agent
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-600">No price comparison data available for this activity yet.</p>
          )}
        </div>
      )}

      {activeSubPage === 'booking' && !bookingConfirmed && (
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-green-600" /> Book Your Adventure
          </h2>
          {!isLoggedIn && (
            <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-6 flex items-center gap-3">
              <XCircle className="h-6 w-6" /> Please login to proceed with booking.
            </div>
          )}
          <form onSubmit={handleBookingSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={bookingDetails.name}
                onChange={handleBookingChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="John Doe"
                required
                disabled={!isLoggedIn}
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={bookingDetails.email}
                onChange={handleBookingChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="you@example.com"
                required
                disabled={!isLoggedIn}
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-gray-700 font-semibold mb-2">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={bookingDetails.phone}
                onChange={handleBookingChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                placeholder="+91 9876543210"
                required
                disabled={!isLoggedIn}
              />
            </div>
            <div>
              <label htmlFor="participants" className="block text-gray-700 font-semibold mb-2">Number of Participants</label>
              <input
                type="number"
                id="participants"
                name="participants"
                value={bookingDetails.participants}
                onChange={handleBookingChange}
                min="1"
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={!isLoggedIn}
              />
            </div>
            <div>
              <label htmlFor="date" className="block text-gray-700 font-semibold mb-2">Preferred Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={bookingDetails.date}
                onChange={handleBookingChange}
                className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={!isLoggedIn}
              />
            </div>
            <button
              type="submit"
              className={`w-full py-3 rounded-lg font-bold text-lg shadow-md transition-colors duration-200 flex items-center justify-center gap-2
                ${isLoggedIn ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-gray-300 text-gray-600 cursor-not-allowed'}`}
              disabled={!isLoggedIn}
            >
              Confirm Booking & Pay (Dummy) <ArrowRight className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}

      {activeSubPage === 'booking-confirmation' && bookingConfirmed && (
        <div className="mt-8 text-center bg-green-50 p-8 rounded-lg shadow-lg">
          <CheckCircle className="h-20 w-20 text-green-600 mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-green-800 mb-4">Booking Confirmed!</h2>
          <p className="text-lg text-gray-700 mb-4">
            Thank you for booking your adventure, **{bookingDetails.name}**!
          </p>
          <p className="text-gray-600 mb-6">
            A confirmation email with all the details for your **{activity.name}** on **{bookingDetails.date}** has been sent to **{bookingDetails.email}**.
          </p>
          <button
            onClick={() => setActivePage('home')}
            className="bg-blue-600 text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-700 transition-colors duration-200 shadow-md"
          >
            Back to Home
          </button>
        </div>
      )}

      {activeSubPage === 'reviews' && (
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <Star className="h-8 w-8 text-yellow-500" /> Verified Reviews
          </h2>
          {activity.reviews && activity.reviews.length > 0 ? (
            <div className="space-y-6">
              {activity.reviews.map((review, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-sm border border-gray-100">
                  <div className="flex items-center mb-2">
                    <span className="font-semibold text-gray-800 mr-2">{review.user}</span>
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="text-gray-700 italic">"{review.comment}"</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Be the first to leave a review for this activity!</p>
          )}
        </div>
      )}

      {activeSubPage === 'ai-plan' && (
        <div className="mt-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-indigo-600" /> AI Itinerary Planning
          </h2>
          {!isLoggedIn && (
            <div className="bg-red-100 text-red-800 p-4 rounded-lg mb-6 flex items-center gap-3">
              <XCircle className="h-6 w-6" /> Please login to use the AI itinerary planning feature.
            </div>
          )}
          {isLoggedIn && (
            <div className="bg-indigo-50 p-6 rounded-lg shadow-md">
              <p className="text-lg text-indigo-800 mb-4">
                Our AI is ready to craft a personalized itinerary for your **{activity.name}**!
                Tell us more about your preferences:
              </p>
              <form className="space-y-4">
                <div>
                  <label htmlFor="ai-pref-days" className="block text-indigo-700 font-semibold mb-2">Ideal number of days:</label>
                  <input type="number" id="ai-pref-days" className="w-full p-2 border border-indigo-300 rounded-md" placeholder="e.g., 3" />
                </div>
                <div>
                  <label htmlFor="ai-pref-interests" className="block text-indigo-700 font-semibold mb-2">Any specific interests (e.g., photography, local cuisine):</label>
                  <textarea id="ai-pref-interests" rows="3" className="w-full p-2 border border-indigo-300 rounded-md" placeholder="Loves scenic views, traditional food..."></textarea>
                </div>
                <button
                  type="submit"
                  className="bg-indigo-600 text-white py-2 px-6 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-md"
                >
                  Generate My Itinerary (Dummy)
                </button>
              </form>
              <p className="mt-6 text-indigo-700">
                *(Note: This is a dummy feature. In a real application, this would interact with an AI model.)*
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// About Us Component
const AboutUs = () => {
  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">About ThrillQuest</h1>
      <p className="text-lg text-gray-700 mb-4">
        ThrillQuest is your ultimate gateway to thrilling experiences across the diverse landscapes of India. We are passionate about connecting adventurers with the best and safest opportunities for trekking, paragliding, rafting, and many more exciting sports.
      </p>
      <p className="text-lg text-gray-700 mb-4">
        Our mission is to simplify your adventure planning by providing aggregated listings, detailed prerequisites, real-time price comparisons, and direct booking options, all in one user-friendly platform. We emphasize responsible tourism and safety, featuring verified reviews and eco-scores for activities.
      </p>
      <p className="text-lg text-gray-700">
        Join us in exploring the incredible natural beauty and adrenaline-pumping activities that India has to offer!
      </p>
    </div>
  );
};

// Contact Us Component
const ContactUs = () => {
  const [message, setMessage] = useState('');

  const showTemporaryMessage = (msg) => {
    setMessage(msg);
    const timeoutId = setTimeout(() => {
      setMessage('');
    }, 3000);
    return () => clearTimeout(timeoutId);
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent default form submission
    showTemporaryMessage('Your message has been sent! We will get back to you soon. (Dummy action)');
    // In a real app, you would send this data to a backend API
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-6">Contact Us</h1>
      <p className="text-lg text-gray-700 mb-4">
        Have questions, suggestions, or need assistance? Feel free to reach out to us!
      </p>
      <div className="space-y-4 text-lg text-gray-800">
        <p className="flex items-center"><Mail className="mr-3 h-6 w-6 text-blue-600" /> Email: support@thrillquest.com</p>
        <p className="flex items-center"><User className="mr-3 h-6 w-6 text-blue-600" /> Phone: +91 98765 43210</p>
        <p className="flex items-center"><MapPin className="mr-3 h-6 w-6 text-blue-600" /> Address: ThrillQuest HQ, New Delhi, India</p>
      </div>

      {message && (
        <div className="bg-blue-100 text-blue-800 p-3 rounded-lg mt-6 mb-4 text-center font-semibold animate-fade-in-out">
          {message}
        </div>
      )}

      <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">Your Name</label>
          <input
            type="text"
            id="name"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="John Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">Your Email</label>
          <input
            type="email"
            id="email"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">Your Message</label>
          <textarea
            id="message"
            rows="5"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Tell us what you think..."
          ></textarea>
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-700 transition-colors duration-200 shadow-md"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12 rounded-t-xl shadow-inner">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-4 text-lg font-semibold">ThrillQuest</p>
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Terms of Service</a>
          <a href="#" className="text-gray-300 hover:text-blue-400 transition-colors">Sitemap</a>
        </div>
        <p className="text-gray-400 text-sm">&copy; {new Date().getFullYear()} ThrillQuest. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default App;
