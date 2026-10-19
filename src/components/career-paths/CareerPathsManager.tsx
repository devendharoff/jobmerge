import React, { useState, useEffect, useCallback } from 'react';
import { Career } from '../../types/careerPaths';
import { getCareerById, CAREER_ROADMAPS } from '../../data/careerRoadmaps';
import { CareerDirectory } from './CareerDirectory';
import { CareerRoadmapView } from './CareerRoadmapView';

interface CareerPathsManagerProps {
  initialCareerId?: string | null;
  onNavigateHome?: () => void;
}

export function CareerPathsManager({ initialCareerId = null, onNavigateHome }: CareerPathsManagerProps) {
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(() => {
    if (initialCareerId) return initialCareerId;
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      return params.get('career') || null;
    }
    return null;
  });

  // Keep URL query parameter in sync with selected career
  const updateCareerUrl = useCallback((careerId: string | null) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (careerId) {
      params.set('career', careerId);
    } else {
      params.delete('career');
    }
    const newQuery = params.toString();
    const newUrl = `${window.location.pathname}${newQuery ? `?${newQuery}` : ''}`;
    window.history.pushState({}, '', newUrl);
  }, []);

  const handleSelectCareer = useCallback((careerId: string) => {
    setSelectedCareerId(careerId);
    updateCareerUrl(careerId);
  }, [updateCareerUrl]);

  const handleBackToCareers = useCallback(() => {
    setSelectedCareerId(null);
    updateCareerUrl(null);
  }, [updateCareerUrl]);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setSelectedCareerId(params.get('career') || null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const selectedCareer = selectedCareerId ? getCareerById(selectedCareerId) : undefined;

  if (selectedCareer) {
    return (
      <CareerRoadmapView 
        career={selectedCareer} 
        onBack={handleBackToCareers} 
      />
    );
  }

  return (
    <CareerDirectory 
      onSelectCareer={handleSelectCareer} 
      onNavigateHome={onNavigateHome} 
    />
  );
}

export default CareerPathsManager;
