import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MapPin, Star, Users, Calendar } from 'lucide-react';
import { destinations, destinationsByContinent, continents } from '../data/destinations';
import './Destinations.css';

export default function Destinations() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const continent = searchParams.get('continent') || 'Europe';
  const [selectedContinent, setSelectedContinent] = useState(continent);

  const filteredDestinations = destinationsByContinent[selectedContinent] || [];

  const handleDestinationClick = (destinationId: string) => {
    navigate(`/search?location=${destinationId}`);
  };

  const handleContinentChange = (continentName: string) => {
    setSelectedContinent(continentName);
    navigate(`/destinations?continent=${continentName}`);
  };

  return (
    <div className="destinations-container">
      <div className="destinations-hero">
        <div className="destinations-hero-content">
          <h1>Explore Popular Destinations</h1>
          <p>Discover amazing stays and experiences across the world</p>
        </div>
      </div>

      <div className="destinations-content">
        {/* Continent Selector */}
        <div className="destinations-filter">
          <h2>Continents</h2>
          <div className="continent-tabs">
            {continents.map((cont) => (
              <button
                key={cont.name}
                className={`continent-tab ${selectedContinent === cont.name ? 'active' : ''}`}
                onClick={() => handleContinentChange(cont.name)}
              >
                {cont.name}
              </button>
            ))}
          </div>
        </div>

        {/* Destinations Grid */}
        <div className="destinations-section">
          <h2>{selectedContinent} Destinations</h2>
          <div className="destinations-grid">
            {filteredDestinations.map((destination) => (
              <div
                key={destination.id}
                className="destination-card"
                onClick={() => handleDestinationClick(destination.name)}
              >
                <div className="destination-image">
                  <img src={destination.image} alt={destination.name} />
                  <div className="destination-overlay"></div>
                </div>

                <div className="destination-info">
                  <div className="destination-header">
                    <h3>{destination.name}</h3>
                    <div className="destination-rating">
                      <Star size={16} className="rating-star" />
                      <span>{destination.rating.toFixed(2)}</span>
                    </div>
                  </div>

                  <p className="destination-description">{destination.description}</p>

                  <div className="destination-stats">
                    <div className="stat">
                      <Users size={16} />
                      <span>{destination.propertyCount.toLocaleString()} properties</span>
                    </div>
                    <div className="stat">
                      <Calendar size={16} />
                      <span>Avg {destination.averagePrice} RWF/night</span>
                    </div>
                  </div>

                  <div className="destination-experiences">
                    <h4>Popular Experiences:</h4>
                    <div className="experiences-list">
                      {destination.topExperiences.slice(0, 3).map((exp, idx) => (
                        <span key={idx} className="experience-tag">
                          {exp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="destination-timing">
                    <p><strong>Best Time to Visit:</strong> {destination.bestTimeToVisit}</p>
                  </div>

                  <button className="destination-cta" onClick={() => handleDestinationClick(destination.name)}>
                    <MapPin size={16} />
                    Explore Properties
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* All Destinations Overview */}
        <div className="destinations-all-section">
          <h2>All Destinations ({destinations.length})</h2>
          <div className="destinations-list">
            {destinations.map((destination) => (
              <button
                key={destination.id}
                className="destination-list-item"
                onClick={() => handleDestinationClick(destination.name)}
              >
                <MapPin size={16} />
                <span>{destination.name}</span>
                <span className="property-badge">{destination.propertyCount}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
