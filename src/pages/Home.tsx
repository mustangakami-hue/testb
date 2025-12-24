import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Users, Compass, Mountain, Building, Waves, TreeDeciduous, Flame, Castle, Tent, Home as HomeIcon } from 'lucide-react';
import { getApiUrl } from '../config/api';
import PropertyCard from '../components/PropertyCard';
import './Home.css';

const categories = [
  { icon: Compass, label: 'Amazing views', type: 'all' },
  { icon: Mountain, label: 'Mountains', type: 'mountains' },
  { icon: Building, label: 'Cities', type: 'cities' },
  { icon: Waves, label: 'Beach', type: 'beach' },
  { icon: TreeDeciduous, label: 'Countryside', type: 'countryside' },
  { icon: Flame, label: 'Trending', type: 'trending' },
  { icon: Castle, label: 'Castles', type: 'castles' },
  { icon: Tent, label: 'Camping', type: 'camping' },
  { icon: HomeIcon, label: 'Cabins', type: 'cabins' },
];

const fallbackProperties = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
    title: 'Modern Beach House',
    description: 'Beautiful beachfront house with stunning ocean views',
    distance: '2,500 kilometers away',
    dates: 'Nov 15-20',
    price: 450,
    rating: 4.92,
    isSuperhost: true,
    category: 'beach',
    currency: 'RWF',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    title: 'Luxury City Apartment',
    description: 'Elegant apartment in the heart of the city',
    distance: '1,200 kilometers away',
    dates: 'Dec 1-6',
    price: 320,
    rating: 4.88,
    isSuperhost: false,
    category: 'cities',
    currency: 'RWF',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800',
    title: 'Cozy Mountain Cabin',
    description: 'Rustic cabin nestled in the mountains with scenic views',
    distance: '3,100 kilometers away',
    dates: 'Dec 10-15',
    price: 280,
    rating: 4.95,
    isSuperhost: true,
    category: 'mountains',
    currency: 'RWF',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    title: 'Countryside Villa',
    description: 'Spacious villa surrounded by rolling hills and vineyards',
    distance: '8,500 kilometers away',
    dates: 'Jan 5-12',
    price: 520,
    rating: 4.91,
    isSuperhost: true,
    category: 'countryside',
    currency: 'RWF',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    title: 'Beachfront Paradise',
    description: 'Tropical paradise with white sand beaches and crystal waters',
    distance: '12,000 kilometers away',
    dates: 'Nov 25-Dec 2',
    price: 180,
    rating: 4.87,
    isSuperhost: false,
    category: 'beach',
    currency: 'RWF',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=800',
    title: 'Historic Castle Stay',
    description: 'Iconic castle with rich history and medieval charm',
    distance: '6,800 kilometers away',
    dates: 'Dec 20-27',
    price: 890,
    rating: 4.96,
    isSuperhost: true,
    category: 'castles',
    currency: 'RWF',
  },
  {
    id: '7',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
    title: 'Modern Lake House',
    description: 'Contemporary house on the lake with private beach access',
    distance: '8,200 kilometers away',
    dates: 'Jan 15-22',
    price: 650,
    rating: 4.93,
    isSuperhost: true,
    category: 'camping',
    currency: 'RWF',
  },
  {
    id: '8',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800',
    title: 'Tropical Resort Villa',
    description: 'Luxurious resort villa with pool and garden',
    distance: '9,500 kilometers away',
    dates: 'Feb 1-8',
    price: 220,
    rating: 4.89,
    isSuperhost: false,
    category: 'beach',
    currency: 'RWF',
  },
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState(0);
  const [properties, setProperties] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchLocation, setSearchLocation] = useState('');
  const [searchCheckIn, setSearchCheckIn] = useState('');
  const [searchCheckOut, setSearchCheckOut] = useState('');
  const [searchGuests, setSearchGuests] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const res = await fetch(getApiUrl('/listings?page=1&limit=6'));
      if (res.ok) {
        const data = await res.json();
        const propertyList = data.data || [];
        if (Array.isArray(propertyList) && propertyList.length > 0) {
          const mapped = propertyList.map((p: Record<string, unknown>) => ({
            id: p.id,
            image: (p.images && Array.isArray(p.images) && p.images[0]) || p.imageCover || p.coverImage || 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
            title: p.title || 'Untitled Property',
            description: p.description || p.title || 'Property description',
            distance: 'Available now',
            dates: 'Flexible dates',
            price: p.pricePerNight || p.price || 0,
            rating: p.avgRating || 4.8 + Math.random() * 0.2,
            isSuperhost: p.featured || false,
            category: p.listingCategory || 'all',
            currency: p.currency || 'RWF',
          }));
          setProperties(mapped);
        } else {
          setProperties(fallbackProperties);
        }
      } else {
        setProperties(fallbackProperties);
      }
    } catch (error) {
      console.error('Failed to fetch properties:', error);
      setProperties(fallbackProperties);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchLocation) params.append('location', searchLocation);
    if (searchCheckIn) params.append('checkIn', searchCheckIn);
    if (searchCheckOut) params.append('checkOut', searchCheckOut);
    if (searchGuests) params.append('guests', searchGuests);
    navigate(`/listings?${params.toString()}`);
  };

  const filteredProperties = activeCategory === 0 
    ? properties 
    : properties.filter(prop => prop.category === categories[activeCategory].label);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-video-container">
          <iframe
            className="hero-video"
            src="https://www.youtube.com/embed/5FVO3IHwIzw?autoplay=1&mute=1&controls=0&showinfo=0&modestbranding=1&rel=0"
            title="Hero Video"
            allow="autoplay; fullscreen; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </div>
        <div className="hero-content">
          <h1>Find your next adventure</h1>
          <p>Discover unique stays and experiences around the world</p>
          <div className="hero-search">
            <div className="hero-search-item">
              <MapPin size={20} />
              <div>
                <label>Where</label>
                <input 
                  type="text" 
                  placeholder="Search destinations" 
                  value={searchLocation}
                  onChange={(e) => setSearchLocation(e.target.value)}
                />
              </div>
            </div>
            <div className="hero-search-divider"></div>
            <div className="hero-search-item">
              <Calendar size={20} />
              <div>
                <label>Check in</label>
                <input 
                  type="date" 
                  value={searchCheckIn}
                  onChange={(e) => setSearchCheckIn(e.target.value)}
                />
              </div>
            </div>
            <div className="hero-search-divider"></div>
            <div className="hero-search-item">
              <Calendar size={20} />
              <div>
                <label>Check out</label>
                <input 
                  type="date" 
                  value={searchCheckOut}
                  onChange={(e) => setSearchCheckOut(e.target.value)}
                />
              </div>
            </div>
            <div className="hero-search-divider"></div>
            <div className="hero-search-item">
              <Users size={20} />
              <div>
                <label>Who</label>
                <input 
                  type="number" 
                  placeholder="Add guests" 
                  min="1"
                  value={searchGuests}
                  onChange={(e) => setSearchGuests(e.target.value)}
                />
              </div>
            </div>
            <button className="hero-search-btn" onClick={handleSearch}>
              <Search size={20} />
              <span>Search</span>
            </button>
          </div>
        </div>
      </section>

      <section className="categories">
        <div className="container">
          <div className="categories-scroll">
            {categories.map((cat, index) => (
              <button
                key={index}
                className={`category-item ${activeCategory === index ? 'active' : ''}`}
                onClick={() => setActiveCategory(index)}
              >
                <cat.icon size={24} />
                <span>{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="listings-section">
        <div className="container">
          {loading ? (
            <div className="loading-grid">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="property-skeleton">
                  <div className="skeleton-image"></div>
                  <div className="skeleton-text"></div>
                  <div className="skeleton-text short"></div>
                </div>
              ))}
            </div>
          ) : (
            <div className="listings-grid">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} {...property} />
              ))}
            </div>
          )}
          {!loading && filteredProperties.length === 0 && (
            <div className="no-properties">
              <h3>No properties found</h3>
              <p>Try adjusting your search or explore all categories</p>
            </div>
          )}
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2>Become a Host</h2>
              <p>Earn extra income and unlock new opportunities by sharing your space.</p>
              <button className="btn btn-accent" onClick={() => navigate('/hosting')}>
                Learn more
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
