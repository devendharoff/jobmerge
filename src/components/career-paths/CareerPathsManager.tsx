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
  // Read initial career from URL query param, prop, or default to first career
  const [selectedCareerId, setSelectedCareerId] = useState<string>(() => {
    if (initialCareerId) return initialCareerId;
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlCareer = params.get('career');
      if (urlCareer && getCareerById(urlCareer)) {
        return urlCareer;
      }
    }
    return CAREER_ROADMAPS[0].id; // 'ai-ml-engineer' as featured in the reference wireframe
  });

  // Mobile view state: 'directory' or 'roadmap'
  const [mobileView, setMobileView] = useState<'directory' | 'roadmap'>('roadmap');

  // Sync URL query parameter
  const updateCareerUrl = useCallback((careerId: string) => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    params.set('career', careerId);
    const newQuery = params.toString();
    const newUrl = `${window.location.pathname}${newQuery ? `?${newQuery}` : ''}`;
    window.history.pushState({}, '', newUrl);
  }, []);

  const handleSelectCareer = useCallback((careerId: string) => {
    setSelectedCareerId(careerId);
    updateCareerUrl(careerId);
    setMobileView('roadmap');
  }, [updateCareerUrl]);

  const handleMobileBack = useCallback(() => {
    setMobileView('directory');
  }, []);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const urlCareer = params.get('career');
      if (urlCareer && getCareerById(urlCareer)) {
        setSelectedCareerId(urlCareer);
        setMobileView('roadmap');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const selectedCareer = getCareerById(selectedCareerId) || CAREER_ROADMAPS[0];

  return (
    <div className="flex-1 flex w-full h-full overflow-hidden bg-[#f8f9fa] relative">
      {/* 
        DESKTOP TWO-PANEL LAYOUT (>= 1024px)
        Left: ~340px - 400px searchable directory (30-35% width)
        Right: 65-70% full vertical interactive learning tree
      */}
      <div className="hidden lg:flex w-full h-full">
        {/* Left Career Directory Panel */}
        <div className="w-[360px] xl:w-[410px] shrink-0 h-full">
          <CareerDirectory
            selectedCareerId={selectedCareerId}
            onSelectCareer={handleSelectCareer}
            className="w-full h-full"
          />
        </div>

        {/* Right Vertical Connected Roadmap View Panel */}
        <div className="flex-1 h-full min-w-0">
          <CareerRoadmapView 
            career={selectedCareer} 
            showBackButton={false} 
          />
        </div>
      </div>

      {/* 
        MOBILE RESPONSIVE SINGLE-PANEL VIEW (< 1024px)
        Switches between directory and full-width roadmap
      */}
      <div className="lg:hidden flex-1 w-full h-full flex flex-col">
        {mobileView === 'directory' ? (
          <CareerDirectory
            selectedCareerId={selectedCareerId}
            onSelectCareer={handleSelectCareer}
            className="w-full h-full"
          />
        ) : (
          <CareerRoadmapView 
            career={selectedCareer} 
            onBack={handleMobileBack}
            showBackButton={true} 
          />
        )}
      </div>
    </div>
  );
}

export default CareerPathsManager;
