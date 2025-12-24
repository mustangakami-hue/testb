import { ArrowLeft, Plus, X, AlertCircle, Check, Upload, Trash2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createListing, updateListing, fetchListingById, CreateListingData } from '../../services/listingsService';
import '../../styles/addListing.css';

function AddListing() {
  const navigate = useNavigate();
  const { id } = useParams<{ id?: string }>();
  const [loading, setLoading] = useState(!!id);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState<CreateListingData>({
    title: '',
    description: '',
    price: 0,
    location: '',
    address: '',
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    amenities: [],
    images: [],
    imageUrl: '',
    category: '',
    status: 'DRAFT',
  });

  const [amenityInput, setAmenityInput] = useState('');
  const [customCategoryInput, setCustomCategoryInput] = useState('');
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');

  const categories = [
    'Amazing views',
    'Mountains',
    'Cities',
    'Beach',
    'Countryside',
    'Trending',
    'Castles',
    'Camping',
    'Cabins',
  ];

  const amenitiesList = [
    'WiFi',
    'Kitchen',
    'Air Conditioning',
    'Heating',
    'Washing Machine',
    'Dryer',
    'TV',
    'Swimming Pool',
    'Gym',
    'Parking',
    'Balcony',
    'Garden',
  ];

  // Load listing if editing
  useEffect(() => {
    if (id && id !== 'new') {
      loadListing(id);
    }
  }, [id]);

  const loadListing = async (listingId: string) => {
    try {
      setLoading(true);
      const data = await fetchListingById(listingId);
      setForm({
        title: data.title || '',
        description: data.description || '',
        price: data.price || 0,
        location: data.location || '',
        address: data.address || '',
        bedrooms: data.bedrooms || 1,
        bathrooms: data.bathrooms || 1,
        maxGuests: data.maxGuests || 2,
        amenities: data.amenities || [],
        images: data.images || [],
        imageUrl: data.imageUrl || '',
        category: data.category || '',
        status: data.status as 'DRAFT' | 'ACTIVE',
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load listing');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleAddAmenity = () => {
    if (amenityInput.trim() && !form.amenities.includes(amenityInput)) {
      setForm((prev) => ({
        ...prev,
        amenities: [...prev.amenities, amenityInput],
      }));
      setAmenityInput('');
    }
  };

  const handleRemoveAmenity = (amenity: string) => {
    setForm((prev) => ({
      ...prev,
      amenities: prev.amenities.filter((a) => a !== amenity),
    }));
  };

  const handleToggleAmenity = (amenity: string) => {
    if (form.amenities.includes(amenity)) {
      handleRemoveAmenity(amenity);
    } else {
      setForm((prev) => ({
        ...prev,
        amenities: [...prev.amenities, amenity],
      }));
    }
  };

  const handleAddCustomCategory = () => {
    if (customCategoryInput.trim()) {
      setForm((prev) => ({
        ...prev,
        category: customCategoryInput.trim(),
      }));
      setCustomCategoryInput('');
      setShowCustomCategory(false);
    }
  };

  const handleAddImageUrl = () => {
    if (form.imageUrl?.trim() && !form.images.includes(form.imageUrl)) {
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, form.imageUrl] as string[],
        imageUrl: '', // Clear input after adding
      }));
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    // Convert files to base64 URLs for preview
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      
      reader.onload = (event) => {
        const imageUrl = event.target?.result as string;
        if (imageUrl && !form.images.includes(imageUrl)) {
          setForm((prev) => ({
            ...prev,
            images: [...prev.images, imageUrl] as string[],
          }));
        }
      };
      
      reader.readAsDataURL(file);
    }

    // Reset input
    e.target.value = '';
  };

  const handleRemoveImage = (index: number) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!form.title || !form.description || !form.location || form.price <= 0) {
      setError('Please fill in all required fields');
      return;
    }

    try {
      setSubmitting(true);
      setError(null);

      if (id && id !== 'new') {
        await updateListing(id, form);
      } else {
        await createListing(form);
      }

      setSuccess(true);
      setTimeout(() => {
        navigate('/host/properties');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save listing');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Loading listing...</p>
      </div>
    );
  }

  return (
    <div className="add-listing-container">
      <div className="listing-header">
        <button className="back-btn" onClick={() => navigate('/host/properties')}>
          <ArrowLeft size={20} />
          Back to Properties
        </button>
        <h1>{id && id !== 'new' ? 'Edit Property' : 'Add New Property'}</h1>
      </div>

      {error && (
        <div className="error-alert">
          <AlertCircle size={20} />
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="success-alert">
          <Check size={20} />
          <p>Property {id && id !== 'new' ? 'updated' : 'created'} successfully! Redirecting...</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="listing-form">
        {/* Tabs */}
        <div className="form-tabs">
          <button
            type="button"
            className={`tab-btn ${activeTab === 'basic' ? 'active' : ''}`}
            onClick={() => setActiveTab('basic')}
          >
            Basic Info
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'details' ? 'active' : ''}`}
            onClick={() => setActiveTab('details')}
          >
            Details
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'images' ? 'active' : ''}`}
            onClick={() => setActiveTab('images')}
          >
            Images
          </button>
          <button
            type="button"
            className={`tab-btn ${activeTab === 'amenities' ? 'active' : ''}`}
            onClick={() => setActiveTab('amenities')}
          >
            Amenities
          </button>
        </div>

        {/* Basic Info Tab */}
        {activeTab === 'basic' && (
          <div className="form-section">
            <h2>Basic Information</h2>

            <div className="form-group">
              <label>Property Title *</label>
              <input
                type="text"
                name="title"
                value={form.title}
                onChange={handleInputChange}
                placeholder="e.g., Beautiful 2BR Apartment in Kigali"
                required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleInputChange}
                placeholder="Describe your property in detail..."
                rows={5}
                required
              />
            </div>

            <div className="form-group">
              <label>Property Category *</label>
              {!showCustomCategory ? (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleInputChange}
                    style={{ flex: 1 }}
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setShowCustomCategory(true)}
                    style={{
                      padding: '10px 15px',
                      backgroundColor: '#f0f0f0',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    + Custom
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="text"
                    value={customCategoryInput}
                    onChange={(e) => setCustomCategoryInput(e.target.value)}
                    placeholder="Enter custom category"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleAddCustomCategory();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomCategory}
                    style={{
                      padding: '10px 15px',
                      backgroundColor: '#007bff',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowCustomCategory(false);
                      setCustomCategoryInput('');
                    }}
                    style={{
                      padding: '10px 15px',
                      backgroundColor: '#f0f0f0',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Cancel
                  </button>
                </div>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Location *</label>
                <input
                  type="text"
                  name="location"
                  value={form.location}
                  onChange={handleInputChange}
                  placeholder="e.g., Kigali, Rwanda"
                  required
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleInputChange}
                  placeholder="Street address"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price per Night (RWF) *</label>
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleInputChange}
                  placeholder="50000"
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label>Image URL</label>
                <input
                  type="url"
                  name="imageUrl"
                  value={form.imageUrl}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image.jpg"
                />
              </div>
            </div>
          </div>
        )}

        {/* Details Tab */}
        {activeTab === 'details' && (
          <div className="form-section">
            <h2>Property Details</h2>

            <div className="form-row">
              <div className="form-group">
                <label>Bedrooms *</label>
                <input
                  type="number"
                  name="bedrooms"
                  value={form.bedrooms}
                  onChange={handleInputChange}
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label>Bathrooms *</label>
                <input
                  type="number"
                  name="bathrooms"
                  value={form.bathrooms}
                  onChange={handleInputChange}
                  min="1"
                  required
                />
              </div>

              <div className="form-group">
                <label>Max Guests *</label>
                <input
                  type="number"
                  name="maxGuests"
                  value={form.maxGuests}
                  onChange={handleInputChange}
                  min="1"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleInputChange}
              >
                <option value="DRAFT">Draft (Not Published)</option>
                <option value="ACTIVE">Active (Published)</option>
              </select>
            </div>
          </div>
        )}

        {/* Images Tab */}
        {activeTab === 'images' && (
          <div className="form-section">
            <h2>Property Images</h2>

            <div className="form-group">
              <label>Add Image URL</label>
              <div className="input-with-btn">
                <input
                  type="url"
                  value={form.imageUrl}
                  onChange={(e) => setForm((prev) => ({ ...prev, imageUrl: e.target.value }))}
                  placeholder="https://example.com/image.jpg"
                />
                <button
                  type="button"
                  onClick={handleAddImageUrl}
                  className="btn-secondary"
                >
                  <Plus size={18} />
                  Add URL
                </button>
              </div>
            </div>

            <div className="form-group">
              <label>Or Upload Images</label>
              <label className="file-upload-label">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
                <div className="file-upload-box">
                  <Upload size={32} />
                  <p className="upload-text">Click to upload or drag and drop</p>
                  <p className="upload-hint">PNG, JPG, GIF up to 10MB each</p>
                </div>
              </label>
            </div>

            {form.images.length > 0 && (
              <div className="images-gallery">
                <h3>Uploaded Images ({form.images.length})</h3>
                <div className="gallery-grid">
                  {form.images.map((image, index) => (
                    <div key={index} className="gallery-item">
                      <img src={image} alt={`Property ${index + 1}`} />
                      <button
                        type="button"
                        className="remove-image-btn"
                        onClick={() => handleRemoveImage(index)}
                        title="Remove image"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Amenities Tab */}
        {activeTab === 'amenities' && (
          <div className="form-section">
            <h2>Amenities</h2>

            <div className="form-group">
              <label>Select Amenities</label>
              <div className="amenities-grid">
                {amenitiesList.map((amenity) => (
                  <button
                    key={amenity}
                    type="button"
                    className={`amenity-btn ${form.amenities.includes(amenity) ? 'selected' : ''}`}
                    onClick={() => handleToggleAmenity(amenity)}
                  >
                    {amenity}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>Add Custom Amenity</label>
              <div className="input-with-btn">
                <input
                  type="text"
                  value={amenityInput}
                  onChange={(e) => setAmenityInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddAmenity()}
                  placeholder="Enter custom amenity"
                />
                <button type="button" onClick={handleAddAmenity} className="btn-secondary">
                  <Plus size={18} />
                  Add
                </button>
              </div>
            </div>

            {form.amenities.length > 0 && (
              <div className="selected-amenities">
                <h3>Selected Amenities</h3>
                <div className="amenity-tags">
                  {form.amenities.map((amenity) => (
                    <div key={amenity} className="amenity-tag">
                      {amenity}
                      <button
                        type="button"
                        onClick={() => handleRemoveAmenity(amenity)}
                        className="remove-btn"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Form Actions */}
        <div className="form-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/host/properties')}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Saving...' : id && id !== 'new' ? 'Update Property' : 'Create Property'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddListing;
