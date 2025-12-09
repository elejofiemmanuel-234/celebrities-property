// Property Data (in a real app, this would come from your backend API)
async function fetchProperties() {
    try {
        // In a real application, you would fetch from your backend API
        // const response = await fetch('/api/properties');
        // const data = await response.json();
        // return data;
        
        // Mock data for demonstration
        return [
            {
                id: 1,
                title: "Luxury Beverly Hills Mansion",
                location: "Beverly Hills, CA",
                bedrooms: 6,
                bathrooms: 8,
                sqft: 12500,
                price: 25000000,
                image: "images/property1.jpg",
                status: "For Sale"
            },
            {
                id: 2,
                title: "Modern Malibu Beach House",
                location: "Malibu, CA",
                bedrooms: 5,
                bathrooms: 6,
                sqft: 7500,
                price: 18500000,
                image: "images/property2.jpg",
                status: "For Sale"
                
            },
            {
                id: 3,
                title: "Historic Bel Air Estate",
                location: "Bel Air, CA",
                bedrooms: 7,
                bathrooms: 9,
                sqft: 15000,
                price: 35000000,
                image: "images/property3.jpg",
                status: "For Sale"
            },
            {
                id: 4,
                title: "Penthouse with City Views",
                location: "New York, NY",
                bedrooms: 4,
                bathrooms: 5,
                sqft: 6000,
                price: 22000000,
                image: "images/property4.jpg",
                status: "For Sale"
            },
            {
                id: 5,
                title: "Waterfront Miami Villa",
                location: "Miami, FL",
                bedrooms: 5,
                bathrooms: 6,
                sqft: 8500,
                price: 19500000,
                image: "images/property5.jpg",
                status: "For Sale"
            },
            {
                id: 6,
                title: "Private Aspen Mountain Retreat",
                location: "Aspen, CO",
                bedrooms: 6,
                bathrooms: 7,
                sqft: 9500,
                price: 28000000,
                image: "images/property6.jpg",
                status: "For Sale"
            }
        ];
    } catch (error) {
        console.error('Error fetching properties:', error);
        return [];
    }
}

// Load properties into the grid
async function loadProperties() {
    const propertiesGrid = document.getElementById('properties-grid');
    if (!propertiesGrid) return;

    const properties = await fetchProperties();
    
    if (properties.length === 0) {
        propertiesGrid.innerHTML = '<p class="text-center">No properties found.</p>';
        return;
    }

    propertiesGrid.innerHTML = properties.map(property => `
        <div class="property-card">
            <div class="property-img">
                <img src="${property.image}" alt="${property.title}">
            </div>
            <div class="property-info">
                <h3>${property.title}</h3>
                <div class="property-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${property.location}</span>
                </div>
                <div class="property-features">
                    <span><i class="fas fa-bed"></i> ${property.bedrooms} Beds</span>
                    <span><i class="fas fa-bath"></i> ${property.bathrooms} Baths</span>
                    <span><i class="fas fa-ruler-combined"></i> ${property.sqft.toLocaleString()} sqft</span>
                </div>
                <div class="property-price">$${property.price.toLocaleString()}</div>
                <span class="property-status">${property.status}</span>
            </div>
        </div>
    `).join('');
}