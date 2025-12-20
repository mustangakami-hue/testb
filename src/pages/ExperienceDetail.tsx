import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Users, Star, Clock } from 'lucide-react';
import './ExperienceDetail.css';

// Experience data - same as in Experiences.tsx
const experiences = [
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
    category: 'Adventure',
    fullDescription: 'Experience the breathtaking Volcanoes National Park with guided mountain hiking adventures. Trek through misty forests and encounter the majestic mountain gorillas. Our expert guides will lead you through pristine wilderness while sharing insights about the local flora, fauna, and conservation efforts.'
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
    category: 'Wildlife',
    fullDescription: 'Encounter the Big Five and countless other species in Rwanda\'s pristine national parks. Experience unparalleled wildlife viewing with expert naturalists. This comprehensive safari experience takes you deep into Akagera National Park for the best chances of spotting lions, elephants, buffalo, leopards, and rhinoceros in their natural habitat.'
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
    category: 'Water Sports',
    fullDescription: 'Discover serene lake landscapes with kayaking, fishing, and scenic boat tours. Perfect for water enthusiasts and nature lovers. Lake Kivu offers crystal-clear waters and stunning views as you explore secluded bays and peaceful shorelines.'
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
    category: 'Culture',
    fullDescription: 'Connect with local communities and experience traditional Rwandan culture firsthand. Learn about crafts, cuisine, and customs from our passionate local guides. Participate in traditional activities, taste authentic Rwandan dishes, and build meaningful connections with local artisans.'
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
    category: 'Wellness',
    fullDescription: 'Relax in exclusive resort experiences combining comfort with natural beauty. Indulge in world-class spa treatments and fine dining. Unwind with therapeutic massages, facials, and wellness activities while enjoying panoramic views of Rwanda\'s landscapes.'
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
    category: 'Extreme Sports',
    fullDescription: 'Thrill-seekers enjoy zip-lining, rock climbing, and extreme water sports. Push your limits with professional instructors and top-notch equipment. All safety protocols are strictly followed with certified instructors and top-quality gear.'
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
    category: 'Nature',
    fullDescription: 'Explore the rich flora of Rwanda through guided botanical garden tours. Learn about medicinal plants and tropical species from knowledgeable botanists. Discover the diverse plant species endemic to Rwanda and their traditional uses.'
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
    category: 'Culinary',
    fullDescription: 'Discover the journey from bean to cup in Rwanda\'s famous coffee plantations. Enjoy tastings and learn about sustainable farming practices. Meet local farmers, learn about coffee cultivation, processing, and roasting techniques.'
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
    category: 'Adventure',
    fullDescription: 'Travel across Rwanda experiencing diverse landscapes from mountains to lakes. A comprehensive journey showcasing Rwanda\'s most iconic destinations and hidden gems. This multi-day experience combines mountain trekking, wildlife safari, cultural immersion, and relaxation.'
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
    category: 'Culture',
    fullDescription: 'Explore Rwanda\'s rich history and resilience. Visit genocide memorials, historical sites, and cultural museums while learning from local guides about Rwanda\'s journey of recovery and development. A deeply moving and educational experience.'
  },
];

export default function ExperienceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const experience = experiences.find(exp => exp.id === parseInt(id || '0'));

  if (!experience) {
    return (
      <div className="experience-detail-page">
        <button className="back-btn" onClick={() => navigate('/experiences')}>
          <ArrowLeft size={20} />
          Back
        </button>
        <div className="not-found">Experience not found</div>
      </div>
    );
  }

  return (
    <div className="experience-detail-page">
      <button className="back-btn" onClick={() => navigate('/experiences')}>
        <ArrowLeft size={20} />
        Back to Experiences
      </button>

      <div className="detail-hero">
        <img src={experience.imageUrl} alt={experience.title} className="hero-image" />
        <div className="hero-overlay">
          <h1>{experience.title}</h1>
        </div>
      </div>

      <div className="detail-container">
        <div className="detail-content">
          <div className="detail-header">
            <div className="header-info">
              <div className="category-badge">{experience.category}</div>
              <div className="rating-section">
                <Star size={16} fill="currentColor" />
                <span className="rating">{experience.rating}</span>
                <span className="reviews">({experience.reviews} reviews)</span>
              </div>
            </div>
            <div className="price-display">${experience.price}</div>
          </div>

          <div className="detail-specs">
            <div className="spec-item">
              <MapPin size={20} />
              <div>
                <p className="spec-label">Location</p>
                <p className="spec-value">{experience.location}</p>
              </div>
            </div>
            <div className="spec-item">
              <Clock size={20} />
              <div>
                <p className="spec-label">Duration</p>
                <p className="spec-value">{experience.duration}</p>
              </div>
            </div>
            <div className="spec-item">
              <Users size={20} />
              <div>
                <p className="spec-label">Group Size</p>
                <p className="spec-value">{experience.groupSize}</p>
              </div>
            </div>
          </div>

          <div className="detail-description">
            <h2>About This Experience</h2>
            <p>{experience.fullDescription}</p>
          </div>

          <div className="detail-highlights">
            <h2>What's Included</h2>
            <ul>
              <li>Professional guide services</li>
              <li>All necessary equipment</li>
              <li>Safety briefing and insurance</li>
              <li>Refreshments and snacks</li>
              <li>Transportation within the experience area</li>
              <li>Photo opportunities</li>
            </ul>
          </div>

          <div className="detail-notes">
            <h2>Important Notes</h2>
            <ul>
              <li>Minimum age and fitness requirements may apply</li>
              <li>Weather conditions may affect the experience</li>
              <li>Cancellation policy: Free cancellation up to 24 hours before</li>
              <li>All participants must sign a liability waiver</li>
              <li>Refunds are not available for cancellations within 24 hours</li>
            </ul>
          </div>
        </div>

        <div className="detail-sidebar">
          <div className="booking-card">
            <div className="price-section">
              <p className="price-label">Price per person</p>
              <p className="price-amount">${experience.price}</p>
            </div>

            <div className="group-info">
              <label>Number of Guests</label>
              <input type="number" min="1" defaultValue="1" />
            </div>

            <div className="date-info">
              <label>Select Date</label>
              <input type="date" />
            </div>

            <button className="book-experience-btn">Book Now</button>

            <div className="booking-info">
              <p>Free cancellation up to 24 hours before</p>
              <p>Confirmation within 24 hours</p>
            </div>
          </div>

          <div className="share-card">
            <h3>Share This Experience</h3>
            <div className="share-buttons">
              <button className="share-btn">Facebook</button>
              <button className="share-btn">Twitter</button>
              <button className="share-btn">WhatsApp</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
