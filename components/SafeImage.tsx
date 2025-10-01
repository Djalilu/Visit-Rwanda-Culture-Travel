import React, { useState } from 'react';
import { ImageIcon } from './Icons';

interface SafeImageProps {
  src: string;
  alt: string;
  className: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({ src, alt, className }) => {
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    if (!hasError) {
        setHasError(true);
    }
  };

  if (hasError || !src) {
    return (
      <div className={`${className} flex items-center justify-center bg-gray-200`}>
        <ImageIcon className="w-12 h-12 text-gray-400" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={handleError}
      loading="lazy"
    />
  );
};
