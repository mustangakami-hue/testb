import { getApiUrl } from '../config/api';

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  location: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  amenities: string[];
  images: string[];
  imageUrl?: string;
  category?: string;
  status: 'DRAFT' | 'ACTIVE' | 'INACTIVE';
  userId: string;
  createdAt: string;
  updatedAt: string;
  reviews?: {
    rating: number;
    count: number;
  };
}

export interface CreateListingData {
  title: string;
  description: string;
  price: number;
  location: string;
  address: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  amenities: string[];
  images: string[];
  imageUrl?: string;
  category?: string;
  status: 'DRAFT' | 'ACTIVE';
}

// Get auth headers
function getHeaders(token?: string) {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const authToken = token || localStorage.getItem('token');
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  return headers;
}

// Fetch all listings for the current user (host)
export async function fetchMyListings(token?: string): Promise<Listing[]> {
  try {
    const response = await fetch(
      getApiUrl('/listings/host'),
      {
        method: 'GET',
        headers: getHeaders(token),
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch listings: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data.listings || data || [];
  } catch (error) {
    console.error('Error fetching listings:', error);
    throw error;
  }
}

// Fetch all active listings for explore/browse
export async function fetchActiveListing(token?: string): Promise<Listing[]> {
  try {
    const response = await fetch(
      getApiUrl('/listings'),
      {
        method: 'GET',
        headers: getHeaders(token),
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch listings: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data.listings || data || [];
  } catch (error) {
    console.error('Error fetching listings:', error);
    throw error;
  }
}

// Fetch single listing by ID
export async function fetchListingById(id: string, token?: string): Promise<Listing> {
  try {
    const response = await fetch(
      getApiUrl(`/listings/${id}`),
      {
        method: 'GET',
        headers: getHeaders(token),
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch listing: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching listing:', error);
    throw error;
  }
}

// Create new listing
export async function createListing(
  listingData: CreateListingData,
  token?: string
): Promise<Listing> {
  try {
    // Upload images to backend endpoint (which uploads to Cloudinary)
    let cloudinaryImageUrls: string[] = [];
    if (listingData.images && listingData.images.length > 0) {
      try {
        console.log('🖼️ Uploading', listingData.images.length, 'images via backend...');
        const uploadPromises = listingData.images.map(async (imageData: string) => {
          // Convert base64 to File
          const arr = imageData.split(',');
          const mime = arr[0].match(/:(.*?);/)?.[1] || 'image/jpeg';
          const bstr = atob(arr[1]);
          const n = bstr.length;
          const u8arr = new Uint8Array(n);
          for (let i = 0; i < n; i++) {
            u8arr[i] = bstr.charCodeAt(i);
          }
          const file = new File([u8arr], `property-image-${Date.now()}.jpg`, { type: mime });

          // Upload to backend endpoint
          const formData = new FormData();
          formData.append('photo', file);

          const uploadResponse = await fetch(getApiUrl('/upload/'), {
            method: 'POST',
            body: formData,
            headers: token ? { Authorization: `Bearer ${token}` } : undefined,
          });

          if (!uploadResponse.ok) {
            throw new Error(`Upload failed: ${uploadResponse.statusText}`);
          }

          const uploadData = await uploadResponse.json();
          console.log('📦 Upload response:', uploadData);
          
          // Handle both response formats
          const photoUrl = uploadData.data?.photoUrl || uploadData.photoUrl || uploadData.url;
          if (!photoUrl) {
            console.error('❌ No photoUrl in response:', uploadData);
            throw new Error('No photoUrl in upload response');
          }
          return photoUrl;
        });

        cloudinaryImageUrls = await Promise.all(uploadPromises);
        console.log('✅ Images uploaded via backend:', cloudinaryImageUrls);
        console.log('🔗 All Cloudinary URLs:', cloudinaryImageUrls.map(url => ({ length: url?.length, startsWith: url?.substring(0, 50) })));
      } catch (err) {
        console.error('❌ Image upload failed:', err);
        throw new Error(`Failed to upload images: ${err instanceof Error ? err.message : 'Unknown error'}`);
      }
    }

    if (cloudinaryImageUrls.length === 0) {
      console.warn('⚠️ No images uploaded, but images array had', listingData.images?.length, 'items');
    }

    // Fetch all amenities to map names to IDs
    let amenityIds: string[] = [];
    if (listingData.amenities && listingData.amenities.length > 0) {
      try {
        const amenitiesResponse = await fetch(getApiUrl('/amenities'), {
          headers: getHeaders(token),
        });
        if (amenitiesResponse.ok) {
          const amenitiesData = await amenitiesResponse.json();
          const amenities = Array.isArray(amenitiesData) ? amenitiesData : amenitiesData.data || [];
          
          // Map amenity names to their IDs
          amenityIds = listingData.amenities
            .map((amenityName: string) => {
              const amenity = amenities.find((a: Record<string, unknown>) => a.name === amenityName);
              return amenity?.id;
            })
            .filter((id: string | undefined): id is string => !!id);
        }
      } catch (err) {
        console.warn('⚠️ Could not fetch amenities:', err);
        // Continue without amenity IDs
      }
    }

    // Transform frontend data to match backend API schema
    const transformedData = {
      title: listingData.title,
      description: listingData.description,
      shortDescription: listingData.description?.substring(0, 100),
      pricePerNight: listingData.price,
      currency: 'RWF',
      city: listingData.location, // location → city
      country: 'Rwanda', // default to Rwanda
      address: listingData.address,
      bedrooms: listingData.bedrooms,
      beds: listingData.bedrooms,
      bathrooms: listingData.bathrooms,
      maxGuests: listingData.maxGuests,
      images: cloudinaryImageUrls, // Use Cloudinary URLs instead of base64
      amenityIds: amenityIds, // Include amenity IDs
      type: 'ENTIRE_PLACE',
      listingCategory: listingData.category || 'ENTIRE_PLACE', // Use custom category or default
      status: listingData.status === 'ACTIVE' ? 'ACTIVE' : 'DRAFT',
      checkInTime: '15:00',
      checkOutTime: '11:00',
      minNights: 1,
      maxNights: 365,
      instantBook: true,
      cancellationPolicy: 'FLEXIBLE',
      smokingAllowed: false,
      petsAllowed: false,
      partiesAllowed: false,
    };

    console.log('🔵 [Frontend] Creating listing with data:', JSON.stringify(transformedData, null, 2));

    const response = await fetch(
      getApiUrl('/listings'),
      {
        method: 'POST',
        headers: getHeaders(token),
        body: JSON.stringify(transformedData),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Response:', errorText);
      throw new Error(`Failed to create listing: ${response.statusText}`);
    }

    const result = await response.json();
    console.log('✅ [Frontend] Created listing response:', JSON.stringify(result, null, 2));
    return result.data || result;
  } catch (error) {
    console.error('Error creating listing:', error);
    throw error;
  }
}

// Update listing
export async function updateListing(
  id: string,
  listingData: Partial<CreateListingData>,
  token?: string
): Promise<Listing> {
  try {
    // Transform frontend data to match backend API schema
    const transformedData: Record<string, unknown> = {};
    
    if (listingData.title) transformedData.title = listingData.title;
    if (listingData.description) transformedData.description = listingData.description;
    if (listingData.price) transformedData.pricePerNight = listingData.price;
    if (listingData.location) transformedData.city = listingData.location;
    if (listingData.address) transformedData.address = listingData.address;
    if (listingData.bedrooms) transformedData.bedrooms = listingData.bedrooms;
    if (listingData.bathrooms) transformedData.bathrooms = listingData.bathrooms;
    if (listingData.maxGuests) transformedData.maxGuests = listingData.maxGuests;
    if (listingData.images) transformedData.images = listingData.images;
    if (listingData.status) transformedData.status = listingData.status === 'ACTIVE' ? 'ACTIVE' : 'DRAFT';
    if (listingData.category) transformedData.listingCategory = listingData.category;
    
    // Handle amenities
    if (listingData.amenities && listingData.amenities.length > 0) {
      try {
        const amenitiesResponse = await fetch(getApiUrl('/amenities'), {
          headers: getHeaders(token),
        });
        if (amenitiesResponse.ok) {
          const amenitiesData = await amenitiesResponse.json();
          const amenities = Array.isArray(amenitiesData) ? amenitiesData : amenitiesData.data || [];
          
          // Map amenity names to their IDs
          const amenityIds = listingData.amenities
            .map((amenityName: string) => {
              const amenity = amenities.find((a: Record<string, unknown>) => a.name === amenityName);
              return amenity?.id;
            })
            .filter((id: string | undefined): id is string => !!id);
          
          if (amenityIds.length > 0) {
            transformedData.amenityIds = amenityIds;
          }
        }
      } catch (err) {
        console.warn('⚠️ Could not fetch amenities:', err);
        // Continue without amenity IDs
      }
    }

    const response = await fetch(
      getApiUrl(`/listings/${id}`),
      {
        method: 'PUT',
        headers: getHeaders(token),
        body: JSON.stringify(transformedData),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API Response:', errorText);
      throw new Error(`Failed to update listing: ${response.statusText}`);
    }

    const result = await response.json();
    return result.data || result;
  } catch (error) {
    console.error('Error updating listing:', error);
    throw error;
  }
}

// Delete listing
export async function deleteListing(id: string, token?: string): Promise<void> {
  try {
    const response = await fetch(
      getApiUrl(`/listings/${id}`),
      {
        method: 'DELETE',
        headers: getHeaders(token),
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to delete listing: ${response.statusText}`);
    }
  } catch (error) {
    console.error('Error deleting listing:', error);
    throw error;
  }
}

// Search and filter listings
export async function searchListings(
  filters: {
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    bedrooms?: number;
    bathrooms?: number;
    maxGuests?: number;
  },
  token?: string
): Promise<Listing[]> {
  try {
    const params = new URLSearchParams();

    if (filters.location) params.append('location', filters.location);
    if (filters.minPrice) params.append('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) params.append('maxPrice', filters.maxPrice.toString());
    if (filters.bedrooms) params.append('bedrooms', filters.bedrooms.toString());
    if (filters.bathrooms) params.append('bathrooms', filters.bathrooms.toString());
    if (filters.maxGuests) params.append('maxGuests', filters.maxGuests.toString());

    const response = await fetch(
      getApiUrl(`/listings?${params.toString()}`),
      {
        method: 'GET',
        headers: getHeaders(token),
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to search listings: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data || data.listings || data || [];
  } catch (error) {
    console.error('Error searching listings:', error);
    throw error;
  }
}
