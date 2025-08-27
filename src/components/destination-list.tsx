'use client';

import { useState, useMemo } from 'react';
import { destinations } from '@/lib/data';
import { DestinationCard } from './destination-card';
import { Input } from './ui/input';
import { Search } from 'lucide-react';

export default function DestinationList() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDestinations = useMemo(() => {
    if (!searchTerm) {
      return destinations;
    }
    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        d.location.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <section>
      <div className="mb-8 max-w-lg mx-auto">
          <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                  type="text"
                  placeholder="Search for destinations (e.g., Paris, Japan)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 py-6 text-base"
              />
          </div>
      </div>
      
      {filteredDestinations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-2">No Destinations Found</h2>
            <p className="text-muted-foreground">Try adjusting your search terms.</p>
        </div>
      )}
    </section>
  );
}
