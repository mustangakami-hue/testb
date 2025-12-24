import { Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { convertToRWF } from '../utils/currencyConverter';
import './PropertyCard.css';

interface PropertyCardProps {
  id: string | number;
  image: string;
  title: string;
  description?: string;
  companyName?: string;
  distance?: string;
  dates?: string;
  price?: number;
  bedrooms?: number;
  bathrooms?: number;
  maxGuests?: number;
  rating?: number;
  isSuperhost?: boolean;
  currency?: string;
}

export default function PropertyCard({
  id,
  image,
  title,
  description,
  companyName,
  price = 0,
  bedrooms,
  bathrooms,
  maxGuests,
  isSuperhost,
  currency = 'RWF'
}: PropertyCardProps) {
  return (
    <Link to={`/property/${id}`} className="property-card">
      <div className="property-image">
        <img src={image} alt={title} />
        <div className="property-overlay"></div>
        <button 
          className="wishlist-btn" 
          onClick={(e) => {
            e.preventDefault();
          }}
        >
          <Heart size={20} fill="currentColor" />
        </button>
        {isSuperhost && (
          <span className="superhost-badge">⭐ Superhost</span>
        )}
      </div>

      <div className="property-content">
        <div className="property-header">
          <h3 className="property-title">{companyName || title}</h3>
        </div>

        {/* Description Section */}
        <div className="property-description">
          <p>{description || title}</p>
        </div>

        {/* Price Section */}
        <div className="property-price-section">
          <div className="price-display">
            <span className="currency">RWF</span>
            <span className="amount">{convertToRWF(price, currency).toLocaleString()}</span>
            <span className="period">/ night</span>
          </div>
        </div>

        {/* Features Grid */}
        {(bedrooms || bathrooms || maxGuests) && (
          <div className="property-features-section">
            <div className="features-row">
              {bedrooms && (
                <div className="feature-box">
                  <label>Beds</label>
                  <span>{bedrooms}</span>
                </div>
              )}
              {bathrooms && (
                <div className="feature-box">
                  <label>Baths</label>
                  <span>{bathrooms}</span>
                </div>
              )}
              {maxGuests && (
                <div className="feature-box">
                  <label>Guests</label>
                  <span>{maxGuests}</span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Link>
  );
}
