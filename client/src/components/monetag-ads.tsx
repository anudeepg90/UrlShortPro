import React, { useEffect, useRef } from "react";

interface MonetagAdsProps {
  zoneId: string;
  placement?: string;
  className?: string;
}

const MonetagAds: React.FC<MonetagAdsProps> = ({ 
  zoneId, 
  placement = "default",
  className = ""
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only on homepage
    if (window.location.pathname !== '/' && window.location.pathname !== '') {
      return;
    }

    // Set the container ID for Monetag to target
    if (containerRef.current) {
      containerRef.current.id = `ad-${zoneId}`;
      containerRef.current.setAttribute('data-zone', zoneId);
    }
  }, [zoneId]);

  // Don't render anything if not on homepage
  if (window.location.pathname !== '/' && window.location.pathname !== '') {
    return null;
  }

  return (
    <div 
      ref={containerRef}
      className={`ad-container bg-gray-100 rounded-lg p-4 text-center ${className}`}
      data-zone={zoneId}
      data-placement={placement}
    >
      <div className="text-gray-500 text-sm mb-2">Advertisement</div>
      <div className="min-h-[250px] flex items-center justify-center">
        <div className="text-gray-400">Ad loading...</div>
      </div>
    </div>
  );
};

// Specialized component for the new zone
export const MonetagAd: React.FC = () => (
  <MonetagAds 
    zoneId="161009" 
    placement="display"
  />
);

export default MonetagAds;