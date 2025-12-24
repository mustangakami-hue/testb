import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchMyListings, deleteListing, Listing } from '../../services/listingsService';
import '../../styles/properties.css';

function Properties() {
  const navigate = useNavigate();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [imageIndex, setImageIndex] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    loadListings();
  }, []);

  const loadListings = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchMyListings();
      setListings(data);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to load properties';
      setError(errorMsg);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this property?')) {
      return;
    }

    try {
      setDeletingId(id);
      await deleteListing(id);
      setListings(listings.filter((l) => l.id !== id));
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to delete property';
      setError(errorMsg);
    } finally {
      setDeletingId(null);
    }
  };

  const handleEdit = (id: string) => {
    navigate(`/host/properties/${id}`);
  };

  const handleView = (id: string) => {
    navigate(`/property/${id}`);
  };

  const nextImage = (id: string, totalImages: number) => {
    setImageIndex((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) + 1) % totalImages,
    }));
  };

  const prevImage = (id: string, totalImages: number) => {
    setImageIndex((prev) => ({
      ...prev,
      [id]: ((prev[id] || 0) - 1 + totalImages) % totalImages,
    }));
  };

  return (
    <div className="properties-container">
      <div className="properties-header">
        <h1 className="dashboard-card-title">My Properties</h1>
        <button
          className="add-property-btn"
          onClick={() => navigate('/host/properties/new')}
        >
          <Plus size={20} />
          Add New Property
        </button>
      </div>

      {error && (
        <div className="error-alert">
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading your properties...</p>
        </div>
      ) : listings.length === 0 ? (
        <div className="empty-state">
          <Plus size={48} />
          <h2>No properties yet</h2>
          <p>Start by adding your first property to get listed on IRU Voyage</p>
          <button
            className="add-property-btn"
            onClick={() => navigate('/host/properties/new')}
          >
            <Plus size={20} />
            Add First Property
          </button>
        </div>
      ) : (
        <div className="properties-grid">
          {listings.map((listing) => {
            const images = listing.images && listing.images.length > 0 ? listing.images : (listing.imageUrl ? [listing.imageUrl] : []);
            const currentImageIndex = imageIndex[listing.id] || 0;
            const currentImage = images[currentImageIndex];

            return (
            <div key={listing.id} className="property-card">
              {images.length > 0 && (
                <div className="property-image">
                  <img src={currentImage} alt={listing.title} />
                  {images.length > 1 && (
                    <>
                      <button
                        className="carousel-btn prev"
                        onClick={() => prevImage(listing.id, images.length)}
                        title="Previous image"
                      >
                        <ChevronLeft size={20} />
                      </button>
                      <button
                        className="carousel-btn next"
                        onClick={() => nextImage(listing.id, images.length)}
                        title="Next image"
                      >
                        <ChevronRight size={20} />
                      </button>
                      <div className="carousel-indicators">
                        {images.map((_, index) => (
                          <div
                            key={index}
                            className={`indicator ${currentImageIndex === index ? 'active' : ''}`}
                            onClick={() => setImageIndex((prev) => ({ ...prev, [listing.id]: index }))}
                          />
                        ))}
                      </div>
                    </>
                  )}
                  <div className="status-badge" data-status={listing.status}>
                    {listing.status}
                  </div>
                </div>
              )}
              <div className="property-content">
                <h3 className="property-title">{listing.title}</h3>
                <p className="property-location">{listing.location}</p>
                <p className="property-description">{listing.description}</p>

                <div className="property-details">
                  <div className="detail-item">
                    <span className="label">Price:</span>
                    <span className="value">${listing.price}/night</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Beds:</span>
                    <span className="value">{listing.bedrooms}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Baths:</span>
                    <span className="value">{listing.bathrooms}</span>
                  </div>
                  <div className="detail-item">
                    <span className="label">Guests:</span>
                    <span className="value">{listing.maxGuests}</span>
                  </div>
                </div>

                <div className="property-actions">
                  <button
                    className="action-btn view-btn"
                    onClick={() => handleView(listing.id)}
                    title="View property details"
                  >
                    <Eye size={18} />
                    View
                  </button>
                  <button
                    className="action-btn edit-btn"
                    onClick={() => handleEdit(listing.id)}
                    title="Edit property"
                  >
                    <Edit size={18} />
                    Edit
                  </button>
                  <button
                    className="action-btn delete-btn"
                    onClick={() => handleDelete(listing.id)}
                    disabled={deletingId === listing.id}
                    title="Delete property"
                  >
                    <Trash2 size={18} />
                    {deletingId === listing.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default Properties;
