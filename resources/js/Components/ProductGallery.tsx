import React, { useState, useRef, useEffect } from 'react';
import '../../css/ProductGallery.css';

type Props = {
  images: string[];
  alt?: string;
  selectedIndex?: number;
  onIndexChange?: (index: number) => void;
};

export default function ProductGallery({ images, alt = 'Producto', selectedIndex, onIndexChange }: Props) {
  const [index, setIndex] = useState<number>(selectedIndex ?? 0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 50, y: 50 });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const mainRef = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!mainRef.current) return;
    const rect = mainRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomPos({ x, y });
  };

  const handleImgLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget as HTMLImageElement;
    if (!mainRef.current) return;
    const containerWidth = mainRef.current.clientWidth;
    if (img.naturalWidth && img.naturalHeight) {
      const newHeight = Math.round((img.naturalHeight / img.naturalWidth) * containerWidth);
      mainRef.current.style.height = `${newHeight}px`;
    } else {
      mainRef.current.style.height = '';
    }
  };

  // Sync with controlled selectedIndex from parent
  useEffect(() => {
    if (typeof selectedIndex === 'number' && selectedIndex !== index) {
      setIndex(selectedIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIndex]);

  return (
    <div className="product-gallery">
      <div
        className="gallery-main"
        ref={mainRef}
        onMouseEnter={() => setIsZoomed(true)}
        onMouseLeave={() => setIsZoomed(false)}
        onMouseMove={handleMouseMove}
        onClick={() => setIsModalOpen(true)}
        role="button"
        aria-label="Abrir imagen" 
        tabIndex={0}
      >
        <img src={images[index]} alt={alt} className="main-image" onLoad={handleImgLoad} />

        {/* Zoom overlay */}
        {isZoomed && (
          <div
            className="zoom" 
            style={{
              backgroundImage: `url(${images[index]})`,
              backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
            }}
          />
        )}
      </div>

      <div className="thumbnails">
        {images.map((src, i) => (
          <button
            key={src + i}
            className={`thumb ${i === index ? 'active' : ''}`}
            onClick={() => {
              setIndex(i);
              if (onIndexChange) onIndexChange(i);
            }}
            aria-label={`Seleccionar imagen ${i + 1}`}
          >
            <img src={src} alt={`${alt} ${i + 1}`} />
          </button>
        ))}
      </div>

      {/* Modal fullscreen */}
      {isModalOpen && (
        <div className="pg-modal" onClick={() => setIsModalOpen(false)}>
          <div className="pg-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="pg-close" onClick={() => setIsModalOpen(false)} aria-label="Cerrar imagen">×</button>
            <img src={images[index]} alt={alt} className="pg-full-image" />
            <div className="pg-modal-thumbs">
              {images.map((src, i) => (
                <button key={src + 'm' + i} className={`thumb ${i === index ? 'active' : ''}`} onClick={() => setIndex(i)}>
                  <img src={src} alt={`mini ${i + 1}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
