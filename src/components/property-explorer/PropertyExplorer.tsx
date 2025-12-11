import { useState, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Property, FilterCategory } from '@/types/property';
import { mockProperties } from '@/data/mockProperties';
import { SearchBar } from './SearchBar';
import { FilterChips } from './FilterChips';
import { QuickStatsBar } from './QuickStatsBar';
import { PropertyGrid } from './PropertyGrid';
import { MapToggle } from './MapToggle';
import { MapView } from './MapView';

export function PropertyExplorer() {
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [isMapView, setIsMapView] = useState(false);

  const filteredProperties = useMemo(() => {
    if (activeFilter === 'All') {
      return properties;
    }
    return properties.filter((property) => property.category === activeFilter);
  }, [properties, activeFilter]);

  const handleToggleFavorite = (id: string) => {
    setProperties((prev) =>
      prev.map((property) =>
        property.id === id
          ? { ...property, isFavorite: !property.isFavorite }
          : property
      )
    );
  };

  const handlePropertyClick = (property: Property) => {
    console.log('Property clicked:', property);
    // Navigate to property detail page
  };

  const handleSearch = (location: string, dates: string, guests: number) => {
    console.log('Search:', { location, dates, guests });
    // Implement search logic
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] noise-texture">
      {/* Header with Search */}
      <div className="sticky top-0 z-40 bg-[#FAF8F5]/80 backdrop-blur-md border-b border-[#2B2B2B]/5">
        <div className="max-w-[1600px] mx-auto px-6 py-6">
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-6 py-8">
        {/* Filters */}
        <div className="mb-6">
          <FilterChips
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
        </div>

        {/* Stats Bar */}
        <div className="mb-8">
          <QuickStatsBar
            totalResults={filteredProperties.length}
            activeFilter={activeFilter}
          />
        </div>

        {/* Grid or Map View */}
        <AnimatePresence mode="wait">
          {isMapView ? (
            <MapView
              key="map"
              properties={filteredProperties}
              onPropertyClick={handlePropertyClick}
            />
          ) : (
            <PropertyGrid
              key="grid"
              properties={filteredProperties}
              onToggleFavorite={handleToggleFavorite}
              onPropertyClick={handlePropertyClick}
            />
          )}
        </AnimatePresence>

        {/* Load More Indicator (for infinite scroll) */}
        {!isMapView && filteredProperties.length > 0 && (
          <div className="mt-16 text-center">
            <p className="text-[#2B2B2B]/40 text-sm font-['Manrope']">
              Showing all {filteredProperties.length} properties
            </p>
          </div>
        )}
      </div>

      {/* Map Toggle Button */}
      <MapToggle isMapView={isMapView} onToggle={() => setIsMapView(!isMapView)} />
    </div>
  );
}
