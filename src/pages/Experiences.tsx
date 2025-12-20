import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Users, Star, Clock } from 'lucide-react';
import './Experiences.css';

interface Experience {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  location: string;
  duration: string;
  groupSize: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    title: 'Mountain Trekking Adventure',
    description: 'Experience the breathtaking Volcanoes National Park with guided mountain hiking adventures. Trek through misty forests and encounter the majestic mountain gorillas.',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
    location: 'Volcanoes National Park',
    duration: '4-6 hours',
    groupSize: '2-10 people',
    price: 450,
    rating: 4.8,
    reviews: 324,
    category: 'Adventure'
  },
  {
    id: 2,
    title: 'Wildlife Safari',
    description: 'Encounter the Big Five and countless other species in Rwanda\'s pristine national parks. Experience unparalleled wildlife viewing with expert naturalists.',
    imageUrl: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=300&fit=crop',
    location: 'Akagera National Park',
    duration: '8-10 hours',
    groupSize: '4-8 people',
    price: 380,
    rating: 4.9,
    reviews: 512,
    category: 'Wildlife'
  },
  {
    id: 3,
    title: 'Lake Adventures',
    description: 'Discover serene lake landscapes with kayaking, fishing, and scenic boat tours. Perfect for water enthusiasts and nature lovers.',
    imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop',
    location: 'Lake Kivu',
    duration: '3-5 hours',
    groupSize: '2-12 people',
    price: 180,
    rating: 4.6,
    reviews: 287,
    category: 'Water Sports'
  },
  {
    id: 4,
    title: 'Cultural Immersion',
    description: 'Connect with local communities and experience traditional Rwandan culture firsthand. Learn about crafts, cuisine, and customs from our passionate local guides.',
    imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
    location: 'Kigali & Villages',
    duration: '5-7 hours',
    groupSize: '2-15 people',
    price: 220,
    rating: 4.7,
    reviews: 198,
    category: 'Culture'
  },
  {
    id: 5,
    title: 'Luxury Retreat Spa Experience',
    description: 'Relax in exclusive resort experiences combining comfort with natural beauty. Indulge in world-class spa treatments and fine dining.',
    imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=300&fit=crop',
    location: 'Premium Resorts',
    duration: 'Full day',
    groupSize: '1-4 people',
    price: 520,
    rating: 4.9,
    reviews: 445,
    category: 'Wellness'
  },
  {
    id: 6,
    title: 'Adventure Sports & Thrills',
    description: 'Thrill-seekers enjoy zip-lining, rock climbing, and extreme water sports. Push your limits with professional instructors and top-notch equipment.',
    imageUrl: 'https://i.pinimg.com/736x/d7/8f/fa/d78ffa07a49df6bb404ee2c694d11434.jpg',
    location: 'Multiple Locations',
    duration: '2-4 hours',
    groupSize: '1-8 people',
    price: 320,
    rating: 4.7,
    reviews: 276,
    category: 'Extreme Sports'
  },
  {
    id: 7,
    title: 'Botanical Gardens Tour',
    description: 'Explore the rich flora of Rwanda through guided botanical garden tours. Learn about medicinal plants and tropical species.',
    imageUrl: 'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=500&h=300&fit=crop',
    location: 'Kigali Botanical Gardens',
    duration: '2-3 hours',
    groupSize: '2-20 people',
    price: 95,
    rating: 4.5,
    reviews: 156,
    category: 'Nature'
  },
  {
    id: 8,
    title: 'Coffee Plantation Tour',
    description: 'Discover the journey from bean to cup in Rwanda\'s famous coffee plantations. Enjoy tastings and learn about sustainable farming.',
    imageUrl: 'https://i.pinimg.com/736x/d7/47/cc/d747cc1aaa2156419645db797abf31cd.jpg',
    location: 'Southern Province',
    duration: '4 hours',
    groupSize: '4-12 people',
    price: 140,
    rating: 4.6,
    reviews: 203,
    category: 'Culinary'
  },
  {
    id: 9,
    title: 'Globe Experience Around Rwanda',
    description: 'Travel across Rwanda experiencing diverse landscapes from mountains to lakes. A comprehensive journey showcasing Rwanda\'s most iconic destinations and hidden gems.',
    imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=500&h=300&fit=crop',
    location: 'Nationwide Tour',
    duration: '3-7 days',
    groupSize: '2-8 people',
    price: 1200,
    rating: 4.9,
    reviews: 189,
    category: 'Adventure'
  },
  {
    id: 10,
    title: 'Historical & Cultural Heritage Tour',
    description: 'Explore Rwanda\'s rich history and resilience. Visit genocide memorials, historical sites, and cultural museums while learning from local guides about Rwanda\'s journey.',
    imageUrl: 'https://images.unsplash.com/photo-1464207687429-7505649dae38?w=500&h=300&fit=crop',
    location: 'Kigali & Historical Sites',
    duration: '6 hours',
    groupSize: '2-15 people',
    price: 95,
    rating: 4.8,
    reviews: 267,
    category: 'Culture'
  },
];

export default function Experiences() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('rating');
  const navigate = useNavigate();

  const categories = ['All', 'Adventure', 'Wildlife', 'Culture', 'Wellness', 'Water Sports', 'Extreme Sports', 'Nature', 'Culinary'];

  const filteredExperiences = selectedCategory === 'All'
    ? experiences
    : experiences.filter(exp => exp.category === selectedCategory);

  const sortedExperiences = [...filteredExperiences].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'rating') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="experiences-page">
      <div className="experiences-header">
        <div className="header-content">
          <h1>Unforgettable Experiences in Rwanda</h1>
          <p>Discover unique and authentic activities tailored for every adventurer</p>
        </div>
      </div>

      <div className="experiences-container">
        <div className="filters-section">
          <h3>Categories</h3>
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <h3 className="sort-title">Sort By</h3>
          <div className="sort-options">
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value)}
              className="sort-select"
            >
              <option value="rating">Highest Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="experiences-grid-section">
          <div className="results-count">
            {sortedExperiences.length} experience{sortedExperiences.length !== 1 ? 's' : ''} found
          </div>

          <div className="experiences-grid">
            {sortedExperiences.map(exp => (
              <div key={exp.id} className="experience-item">
                <div 
                  className="experience-image-container"
                  style={{ backgroundImage: `url(${exp.imageUrl})` }}
                >
                  <div className="category-badge">{exp.category}</div>
                  <div className="price-tag">${exp.price}</div>
                </div>

                <div className="experience-details">
                  <h3 className="experience-title">{exp.title}</h3>
                  
                  <div className="experience-meta">
                    <div className="meta-item">
                      <MapPin size={16} />
                      <span>{exp.location}</span>
                    </div>
                    <div className="meta-item">
                      <Clock size={16} />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <p className="experience-description">{exp.description}</p>

                  <div className="experience-footer">
                    <div className="rating-section">
                      <div className="stars">
                        <Star size={14} fill="currentColor" />
                        <span className="rating-value">{exp.rating}</span>
                      </div>
                      <span className="reviews-count">({exp.reviews})</span>
                    </div>
                    <div className="group-size">
                      <Users size={14} />
                      <span>{exp.groupSize}</span>
                    </div>
                  </div>

                  <button 
                    className="learn-more-btn"
                    onClick={() => navigate(`/experience/${exp.id}`)}
                  >
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
