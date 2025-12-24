import React, { useState, useCallback, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow, Circle, DirectionsRenderer } from '@react-google-maps/api';
import {
  MapPin, Navigation, Filter, Search, Layers, Target, Radius, Clock, Users, ArrowRight,
  TrendingUp, Zap, Star, Route, Bookmark, Share2, AlertCircle, ChevronDown,
  X, Check, MapIcon, List, Grid, Compass, RefreshCw, ZoomIn, ZoomOut
} from 'lucide-react';
import { MOCK_TASKS } from '../../constants';
import TaskCard from '../cards/TaskCard';

const containerStyle = {
  width: '100%',
  height: '600px',
};

// Johannesburg center
const defaultCenter = {
  lat: -26.2041,
  lng: 28.0473
};

const MapScreenEnhanced = ({ darkMode, setSelectedTask, showToast, bookmarkedTasks, setBookmarkedTasks }) => {
  const [map, setMap] = useState(null);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [viewMode, setViewMode] = useState('map');
  const [userLocation, setUserLocation] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [radiusFilter, setRadiusFilter] = useState(5); // km
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('distance');
  const [directions, setDirections] = useState(null);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [mapType, setMapType] = useState('roadmap');
  const [showLegend, setShowLegend] = useState(true);
  const [clusteredView, setClusteredView] = useState(false);
  const [impactFilter, setImpactFilter] = useState('all');

  // Load Google Maps
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || ''
  });

  // Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          showToast?.('📍 Location detected! Showing nearby opportunities');
        },
        (error) => {
          console.error('Error getting location:', error);
          setUserLocation(defaultCenter);
          showToast?.('Using default location: Johannesburg', 'info');
        }
      );
    } else {
      setUserLocation(defaultCenter);
    }
  }, [showToast]);

  const onLoad = useCallback((map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  // Center map on user location
  const centerOnUser = () => {
    if (userLocation && map) {
      map.panTo(userLocation);
      map.setZoom(13);
      showToast?.('📍 Centered on your location', 'success');
    } else {
      showToast?.('Location not available', 'error');
    }
  };

  // Get directions to selected location
  const getDirections = (destination) => {
    if (!userLocation) {
      showToast?.('Please enable location to get directions', 'error');
      return;
    }

    const directionsService = new window.google.maps.DirectionsService();
    directionsService.route(
      {
        origin: userLocation,
        destination: destination,
        travelMode: window.google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        if (status === window.google.maps.DirectionsStatus.OK) {
          setDirections(result);
          setSelectedRoute(destination);
          showToast?.('🗺️ Route calculated successfully!', 'success');
        } else {
          showToast?.('Could not calculate route', 'error');
        }
      }
    );
  };

  // Clear directions
  const clearDirections = () => {
    setDirections(null);
    setSelectedRoute(null);
    showToast?.('Route cleared', 'info');
  };

  // Filter tasks
  const filteredTasks = MOCK_TASKS.filter(task => {
    const matchesSearch = !searchQuery ||
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === 'all' ||
      task.category.toLowerCase() === categoryFilter.toLowerCase();

    const matchesImpact = impactFilter === 'all' ||
      (impactFilter === 'high' && task.participants.joined > 30) ||
      (impactFilter === 'medium' && task.participants.joined >= 15 && task.participants.joined <= 30) ||
      (impactFilter === 'low' && task.participants.joined < 15);

    return matchesSearch && matchesCategory && matchesImpact;
  });

  // Sort tasks
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.participants.joined - a.participants.joined;
      case 'recent':
        return b.id - a.id;
      case 'distance':
      default:
        return parseFloat(a.distance) - parseFloat(b.distance);
    }
  });

  const mapOptions = {
    styles: darkMode ? [
      { elementType: "geometry", stylers: [{ color: "#212121" }] },
      { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
      { elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
      { elementType: "labels.text.stroke", stylers: [{ color: "#212121" }] },
      { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#757575" }] },
      { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#757575" }] },
      { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#181818" }] },
      { featureType: "poi.park", elementType: "labels.text.fill", stylers: [{ color: "#616161" }] },
      { featureType: "road", elementType: "geometry.fill", stylers: [{ color: "#2c2c2c" }] },
      { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#8a8a8a" }] },
      { featureType: "water", elementType: "geometry", stylers: [{ color: "#000000" }] },
      { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#3d3d3d" }] }
    ] : [],
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
  };

  // Custom marker icon based on category
  const getMarkerIcon = (category) => {
    const colors = {
      'Food': '#10b981',
      'Education': '#3b82f6',
      'Environment': '#22c55e',
      'Healthcare': '#ef4444',
      'Sports': '#f59e0b'
    };
    return {
      path: window.google?.maps?.SymbolPath?.CIRCLE,
      fillColor: colors[category] || '#6366f1',
      fillOpacity: 1,
      strokeColor: '#ffffff',
      strokeWeight: 2,
      scale: 10,
    };
  };

  if (loadError) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className={`text-center p-8 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <p className={`text-lg font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            🗺️ Map View (Demo Mode)
          </p>
          <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
            To enable Google Maps, add your API key to .env file as REACT_APP_GOOGLE_MAPS_API_KEY
          </p>
          <button
            onClick={() => setViewMode('list')}
            className="mt-4 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            Switch to List View
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-6 animate-fade-in min-h-screen py-8 px-2 sm:px-6 md:px-12 ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white' : 'bg-gradient-to-br from-emerald-50/30 via-teal-50/30 to-white/80 text-gray-900'}`}>
      {/* Enhanced Page Header */}
      <div className="flex flex-col gap-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl animate-pulse">
                <MapIcon className="w-7 h-7 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                <Navigation className="w-3 h-3 text-white" />
              </div>
            </div>
            <div>
              <h1 className={`text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent`}>
                Interactive Map
              </h1>
              <p className={`text-sm mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                Discover opportunities near you with live navigation
              </p>
            </div>
          </div>

          {/* Map Type Selector */}
          <div className="flex gap-2">
            {['roadmap', 'satellite', 'hybrid', 'terrain'].map((type) => (
              <button
                key={type}
                onClick={() => {
                  setMapType(type);
                  if (map) map.setMapTypeId(type);
                  showToast?.(`Map type: ${type}`, 'info');
                }}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all capitalize ${
                  mapType === type
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                    : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className={`p-4 rounded-2xl shadow-lg backdrop-blur-xl ${darkMode ? 'bg-gradient-to-br from-emerald-900/40 to-teal-900/40 border border-emerald-500/20' : 'bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200'}`}>
            <div className="flex items-center justify-between mb-2">
              <Zap className={`w-5 h-5 ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
              <TrendingUp className="w-4 h-4 text-green-500" />
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {filteredTasks.length}
            </p>
            <p className={`text-xs ${darkMode ? 'text-emerald-400' : 'text-emerald-700'}`}>
              Available Now
            </p>
          </div>

          <div className={`p-4 rounded-2xl shadow-lg backdrop-blur-xl ${darkMode ? 'bg-gradient-to-br from-blue-900/40 to-indigo-900/40 border border-blue-500/20' : 'bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200'}`}>
            <div className="flex items-center justify-between mb-2">
              <Radius className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
              <Compass className="w-4 h-4 text-blue-500" />
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {radiusFilter}km
            </p>
            <p className={`text-xs ${darkMode ? 'text-blue-400' : 'text-blue-700'}`}>
              Search Radius
            </p>
          </div>

          <div className={`p-4 rounded-2xl shadow-lg backdrop-blur-xl ${darkMode ? 'bg-gradient-to-br from-purple-900/40 to-pink-900/40 border border-purple-500/20' : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200'}`}>
            <div className="flex items-center justify-between mb-2">
              <Star className={`w-5 h-5 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
              <Check className="w-4 h-4 text-purple-500" />
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {bookmarkedTasks?.size || 0}
            </p>
            <p className={`text-xs ${darkMode ? 'text-purple-400' : 'text-purple-700'}`}>
              Bookmarked
            </p>
          </div>

          <div className={`p-4 rounded-2xl shadow-lg backdrop-blur-xl ${darkMode ? 'bg-gradient-to-br from-orange-900/40 to-red-900/40 border border-orange-500/20' : 'bg-gradient-to-br from-orange-50 to-red-50 border border-orange-200'}`}>
            <div className="flex items-center justify-between mb-2">
              <Route className={`w-5 h-5 ${darkMode ? 'text-orange-400' : 'text-orange-600'}`} />
              <Navigation className="w-4 h-4 text-orange-500" />
            </div>
            <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {directions ? '1' : '0'}
            </p>
            <p className={`text-xs ${darkMode ? 'text-orange-400' : 'text-orange-700'}`}>
              Active Route
            </p>
          </div>
        </div>
      </div>

      {/* Search and Controls */}
      <div className="flex flex-col lg:flex-row gap-3">
        {/* Search Bar */}
        <div className={`flex-1 relative rounded-xl shadow-md ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search location, opportunity..."
            className={`w-full pl-12 pr-4 py-3 rounded-xl border-0 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
              darkMode ? 'bg-gray-800 text-white placeholder-gray-400' : 'bg-white text-gray-900 placeholder-gray-500'
            }`}
          />
        </div>

        {/* Action Buttons */}
        <button
          onClick={centerOnUser}
          className="group px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md hover:shadow-xl transition-all hover:scale-105 flex items-center gap-2"
        >
          <Target className="w-5 h-5 group-hover:rotate-90 transition-transform" />
          <span className="hidden sm:inline">My Location</span>
        </button>

        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-5 py-3 rounded-xl shadow-md transition-all hover:scale-105 flex items-center gap-2 ${
            showFilters ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white' :
            darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-white text-gray-700 hover:bg-gray-50'
          }`}
        >
          <Filter className="w-5 h-5" />
          <span className="hidden sm:inline">Filters</span>
        </button>
      </div>

      {/* Enhanced Filters Panel */}
      {showFilters && (
        <div className={`p-6 rounded-2xl shadow-xl ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} animate-slide-down`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-lg font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              <Filter className="w-5 h-5 text-blue-500" />
              Advanced Filters
            </h3>
            <button
              onClick={() => {
                setCategoryFilter('all');
                setImpactFilter('all');
                setRadiusFilter(5);
                setSortBy('distance');
                showToast?.('Filters reset', 'info');
              }}
              className={`text-sm font-semibold px-3 py-1 rounded-lg ${
                darkMode ? 'text-blue-400 hover:bg-gray-700' : 'text-blue-600 hover:bg-blue-50'
              }`}
            >
              Reset All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Category Filter */}
            <div>
              <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                <Grid className="w-4 h-4 inline mr-1" />
                Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className={`w-full px-4 py-2 rounded-xl border-0 focus:ring-2 focus:ring-blue-500 transition-all ${
                  darkMode ? 'bg-gray-700 text-white' : 'bg-gray-50 text-gray-900'
                }`}
              >
                <option value="all">All Categories</option>
                <option value="food">🍲 Food</option>
                <option value="education">📚 Education</option>
                <option value="environment">🌱 Environment</option>
                <option value="healthcare">❤️ Healthcare</option>
                <option value="sports">⚽ Sports</option>
              </select>
            </div>

            {/* Impact Filter */}
            <div>
              <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                <TrendingUp className="w-4 h-4 inline mr-1" />
                Impact Level
              </label>
              <select
                value={impactFilter}
                onChange={(e) => setImpactFilter(e.target.value)}
                className={`w-full px-4 py-2 rounded-xl border-0 focus:ring-2 focus:ring-purple-500 transition-all ${
                  darkMode ? 'bg-gray-700 text-white' : 'bg-gray-50 text-gray-900'
                }`}
              >
                <option value="all">All Levels</option>
                <option value="high">🔥 High Impact (30+)</option>
                <option value="medium">⭐ Medium Impact (15-30)</option>
                <option value="low">💡 Low Impact (&lt;15)</option>
              </select>
            </div>

            {/* Radius Filter */}
            <div>
              <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                <Radius className="w-4 h-4 inline mr-1" />
                Radius: {radiusFilter}km
              </label>
              <input
                type="range"
                min="1"
                max="20"
                value={radiusFilter}
                onChange={(e) => setRadiusFilter(Number(e.target.value))}
                className="w-full h-3 bg-gradient-to-r from-emerald-200 to-teal-200 rounded-lg appearance-none cursor-pointer accent-emerald-500"
                style={{
                  background: `linear-gradient(to right, #10b981 0%, #10b981 ${(radiusFilter / 20) * 100}%, ${darkMode ? '#374151' : '#e5e7eb'} ${(radiusFilter / 20) * 100}%, ${darkMode ? '#374151' : '#e5e7eb'} 100%)`
                }}
              />
              <div className="flex justify-between text-xs mt-1">
                <span className={darkMode ? 'text-gray-500' : 'text-gray-500'}>1km</span>
                <span className={darkMode ? 'text-gray-500' : 'text-gray-500'}>20km</span>
              </div>
            </div>

            {/* Sort By */}
            <div>
              <label className={`block text-sm font-semibold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                <List className="w-4 h-4 inline mr-1" />
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`w-full px-4 py-2 rounded-xl border-0 focus:ring-2 focus:ring-orange-500 transition-all ${
                  darkMode ? 'bg-gray-700 text-white' : 'bg-gray-50 text-gray-900'
                }`}
              >
                <option value="distance">📍 Nearest First</option>
                <option value="popular">🔥 Most Popular</option>
                <option value="recent">⏰ Most Recent</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* View Toggle */}
      <div className="flex gap-2">
        <button
          onClick={() => setViewMode('map')}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg ${
            viewMode === 'map'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white scale-105'
              : darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700'
          }`}
        >
          <MapPin className="w-5 h-5" />
          Map View
        </button>
        <button
          onClick={() => setViewMode('list')}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg ${
            viewMode === 'list'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white scale-105'
              : darkMode ? 'bg-gray-800 text-gray-300' : 'bg-white text-gray-700'
          }`}
        >
          <Layers className="w-5 h-5" />
          List View
        </button>
      </div>

      {viewMode === 'map' ? (
        <div className="space-y-4">
          {/* Google Map */}
          <div className="rounded-2xl shadow-2xl overflow-hidden">
            {isLoaded ? (
              <GoogleMap
                mapContainerStyle={containerStyle}
                center={userLocation || defaultCenter}
                zoom={12}
                onLoad={onLoad}
                onUnmount={onUnmount}
                options={mapOptions}
              >
                {/* User Location Marker */}
                {userLocation && (
                  <Marker
                    position={userLocation}
                    icon={{
                      path: window.google.maps.SymbolPath.CIRCLE,
                      fillColor: '#3b82f6',
                      fillOpacity: 1,
                      strokeColor: '#ffffff',
                      strokeWeight: 3,
                      scale: 8,
                    }}
                  />
                )}

                {/* User Radius Circle */}
                {userLocation && (
                  <Circle
                    center={userLocation}
                    radius={radiusFilter * 1000} // Convert km to meters
                    options={{
                      fillColor: '#10b981',
                      fillOpacity: 0.1,
                      strokeColor: '#10b981',
                      strokeOpacity: 0.5,
                      strokeWeight: 2,
                    }}
                  />
                )}

                {/* Task Markers */}
                {filteredTasks.map((task) => (
                  <Marker
                    key={task.id}
                    position={task.coordinates}
                    onClick={() => setSelectedMarker(task)}
                    icon={getMarkerIcon(task.category)}
                    animation={task.featured ? window.google.maps.Animation.BOUNCE : null}
                  />
                ))}

                {/* Enhanced Info Window */}
                {selectedMarker && (
                  <InfoWindow
                    position={selectedMarker.coordinates}
                    onCloseClick={() => setSelectedMarker(null)}
                  >
                    <div className="p-3 max-w-sm">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-gray-900 flex items-center gap-2 flex-1">
                          <span className="text-3xl">{selectedMarker.emoji}</span>
                          <span className="text-base">{selectedMarker.title}</span>
                        </h3>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          selectedMarker.category === 'Food' ? 'bg-emerald-100 text-emerald-700' :
                          selectedMarker.category === 'Education' ? 'bg-blue-100 text-blue-700' :
                          selectedMarker.category === 'Environment' ? 'bg-green-100 text-green-700' :
                          selectedMarker.category === 'Healthcare' ? 'bg-red-100 text-red-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {selectedMarker.category}
                        </span>
                      </div>

                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{selectedMarker.description}</p>

                      <div className="grid grid-cols-3 gap-2 mb-3 p-2 bg-gray-50 rounded-lg">
                        <div className="text-center">
                          <MapPin className="w-4 h-4 mx-auto text-blue-500 mb-1" />
                          <p className="text-xs font-semibold text-gray-900">{selectedMarker.distance}</p>
                          <p className="text-xs text-gray-500">Away</p>
                        </div>
                        <div className="text-center">
                          <Clock className="w-4 h-4 mx-auto text-purple-500 mb-1" />
                          <p className="text-xs font-semibold text-gray-900">{selectedMarker.duration}</p>
                          <p className="text-xs text-gray-500">Duration</p>
                        </div>
                        <div className="text-center">
                          <Users className="w-4 h-4 mx-auto text-orange-500 mb-1" />
                          <p className="text-xs font-semibold text-gray-900">{selectedMarker.participants.joined}/{selectedMarker.participants.total}</p>
                          <p className="text-xs text-gray-500">Joined</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            getDirections(selectedMarker.coordinates);
                          }}
                          className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-semibold hover:bg-blue-600 transition-all flex items-center justify-center gap-1"
                        >
                          <Navigation className="w-4 h-4" />
                          Directions
                        </button>
                        <button
                          onClick={() => {
                            setSelectedTask(selectedMarker);
                            setSelectedMarker(null);
                          }}
                          className="flex-1 px-3 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg text-sm font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-1"
                        >
                          View Details
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </InfoWindow>
                )}

                {/* Directions Renderer */}
                {directions && (
                  <DirectionsRenderer
                    directions={directions}
                    options={{
                      polylineOptions: {
                        strokeColor: '#10b981',
                        strokeWeight: 5,
                        strokeOpacity: 0.8,
                      },
                      suppressMarkers: false,
                    }}
                  />
                )}
              </GoogleMap>
            ) : (
              <div className="flex items-center justify-center h-96 bg-gray-100 dark:bg-gray-800">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
                  <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Loading map...</p>
                </div>
              </div>
            )}
          </div>

          {/* Active Route Panel */}
          {directions && (
            <div className={`p-6 rounded-2xl shadow-xl backdrop-blur-xl ${
              darkMode ? 'bg-gradient-to-br from-blue-900/80 to-purple-900/80 border border-blue-500/30' : 'bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200'
            } animate-slide-down`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500 rounded-xl">
                    <Route className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Active Route
                    </h4>
                    <p className={`text-sm ${darkMode ? 'text-blue-300' : 'text-blue-700'}`}>
                      {directions.routes[0]?.legs[0]?.distance?.text} • {directions.routes[0]?.legs[0]?.duration?.text}
                    </p>
                  </div>
                </div>
                <button
                  onClick={clearDirections}
                  className={`px-4 py-2 rounded-xl font-semibold transition-all flex items-center gap-2 ${
                    darkMode ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}
                >
                  <X className="w-4 h-4" />
                  Clear Route
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-blue-500/10' : 'bg-white'}`}>
                  <p className={`text-xs mb-1 ${darkMode ? 'text-blue-300' : 'text-blue-600'}`}>Distance</p>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {directions.routes[0]?.legs[0]?.distance?.text}
                  </p>
                </div>
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-purple-500/10' : 'bg-white'}`}>
                  <p className={`text-xs mb-1 ${darkMode ? 'text-purple-300' : 'text-purple-600'}`}>Est. Time</p>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    {directions.routes[0]?.legs[0]?.duration?.text}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Enhanced Map Legend */}
          <div className={`p-5 rounded-2xl shadow-lg ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-100'}`}>
            <div className="flex items-center justify-between mb-4">
              <h4 className={`text-sm font-bold flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                <Layers className="w-4 h-4 text-emerald-500" />
                Map Legend
              </h4>
              <button
                onClick={() => setShowLegend(!showLegend)}
                className={`text-xs font-semibold px-2 py-1 rounded-lg ${
                  darkMode ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {showLegend ? 'Hide' : 'Show'}
              </button>
            </div>

            {showLegend && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-xs">
                  <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-emerald-500 rounded-full shadow-sm" />
                    <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Food</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-blue-500 rounded-full shadow-sm" />
                    <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Education</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-green-500 rounded-full shadow-sm" />
                    <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Environment</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-red-500 rounded-full shadow-sm" />
                    <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Healthcare</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors cursor-pointer">
                    <div className="w-4 h-4 bg-amber-500 rounded-full shadow-sm" />
                    <span className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>Sports</span>
                  </div>
                </div>

                <div className={`pt-3 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full border-2 border-white" />
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Your Location</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 border-2 border-emerald-500 rounded-full bg-emerald-500/20" />
                      <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Search Radius</span>
                    </div>
                    {directions && (
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-0.5 bg-emerald-500" />
                        <span className={darkMode ? 'text-gray-400' : 'text-gray-600'}>Active Route</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* List View */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {sortedTasks.length > 0 ? (
            sortedTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => setSelectedTask(task)}
                bookmarked={bookmarkedTasks?.has(task.id)}
                setBookmarkedTasks={setBookmarkedTasks}
                darkMode={darkMode}
                showToast={showToast}
              />
            ))
          ) : (
            <div className="col-span-2 text-center py-12">
              <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                No opportunities found. Try adjusting your filters.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default MapScreenEnhanced;

