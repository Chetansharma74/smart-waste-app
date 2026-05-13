import { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiUpload, FiMapPin, FiCamera, FiX } from 'react-icons/fi';
import { useReports } from '../context/ReportsContext';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function ReportWaste() {
  const navigate = useNavigate();
  const { addReport } = useReports();
  const [submitted, setSubmitted] = useState(false);
  const [images, setImages] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [locationText, setLocationText] = useState('');
  const [wasteType, setWasteType] = useState('');
  const [severity, setSeverity] = useState('');
  const [description, setDescription] = useState('');
  const fileInputRef = useRef(null);
  const dragCounter = useRef(0);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  // Initialize Leaflet map
  useEffect(() => {
    if (mapInstanceRef.current || !mapRef.current) return;

    const defaultCenter = [28.6139, 77.209];

    const map = L.map(mapRef.current, {
      center: defaultCenter,
      zoom: 13,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(map);

    const greenIcon = L.icon({
      iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    map.on('click', (e) => {
      const { lat, lng } = e.latlng;
      if (markerRef.current) {
        markerRef.current.setLatLng([lat, lng]);
      } else {
        markerRef.current = L.marker([lat, lng], { icon: greenIcon }).addTo(map);
      }
      setLocationText(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
    });

    // Try user geolocation
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = [pos.coords.latitude, pos.coords.longitude];
          map.flyTo(coords, 15, { duration: 1.2 });
          markerRef.current = L.marker(coords, { icon: greenIcon }).addTo(map);
          setLocationText(`${coords[0].toFixed(5)}, ${coords[1].toFixed(5)}`);
        },
        () => {}
      );
    }

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markerRef.current = null;
    };
  }, []);

  const handleFiles = useCallback((files) => {
    const validFiles = Array.from(files).filter(f => f.type.startsWith('image/'));
    if (validFiles.length === 0) return;

    validFiles.forEach(file => {
      if (file.size > 10 * 1024 * 1024) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        setImages(prev => [...prev, { name: file.name, size: file.size, url: e.target.result }]);
      };
      reader.readAsDataURL(file);
    });
  }, []);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current++;
    setDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragCounter.current--;
    if (dragCounter.current === 0) setDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    dragCounter.current = 0;
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const formatSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addReport({
      type: wasteType,
      severity,
      location: locationText,
      description,
      images: images.length,
    });
    setSubmitted(true);
    setTimeout(() => {
      navigate('/my-reports');
    }, 1500);
  };

  return (
    <div>
      <div className="page-header animate-in">
        <h2>Report Waste</h2>
        <p>Help keep your community clean by reporting waste issues</p>
      </div>

      {submitted && (
        <div className="card animate-in" style={{
          marginBottom: 24,
          background: 'rgba(16,185,129,0.1)',
          borderColor: 'var(--accent)',
          display: 'flex',
          alignItems: 'center',
          gap: 12
        }}>
          <span style={{ fontSize: 24 }}>✅</span>
          <div>
            <strong>Report Submitted!</strong>
            <p style={{ color: 'var(--text-muted)', fontSize: 13, marginTop: 4 }}>
              Thank you! Your report has been received and will be processed shortly.
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="content-grid-equal">
          <div className="card animate-in delay-1">
            <div className="card-title">Waste Details</div>
            <div className="report-grid">
              <div className="form-group">
                <label>Waste Type</label>
                <select className="form-control" required value={wasteType} onChange={(e) => setWasteType(e.target.value)}>
                  <option value="">Select type...</option>
                  <option>Organic / Biodegradable</option>
                  <option>Plastic</option>
                  <option>Paper / Cardboard</option>
                  <option>Glass</option>
                  <option>Metal</option>
                  <option>E-Waste</option>
                  <option>Hazardous</option>
                  <option>Mixed / Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Severity</label>
                <select className="form-control" required value={severity} onChange={(e) => setSeverity(e.target.value)}>
                  <option value="">Select severity...</option>
                  <option>🟢 Low — Minor litter</option>
                  <option>🟡 Medium — Overflowing bin</option>
                  <option>🟠 High — Illegal dumping</option>
                  <option>🔴 Critical — Hazardous waste</option>
                </select>
              </div>
              <div className="form-group full-width">
                <label>Location</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Click on the map to pin location..."
                    required
                    style={{ paddingRight: 40 }}
                    value={locationText}
                    onChange={(e) => setLocationText(e.target.value)}
                  />
                  <FiMapPin style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--accent)' }} />
                </div>
              </div>
              <div className="form-group full-width">
                <label>Description</label>
                <textarea className="form-control" placeholder="Describe the waste issue in detail..." rows={4} required value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
            </div>
          </div>

          <div className="card animate-in delay-2">
            <div className="card-title">Photo Evidence</div>

            {/* Drag & Drop Upload Area */}
            <div
              className="upload-area"
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              style={{
                borderColor: dragging ? 'var(--accent)' : undefined,
                background: dragging ? 'rgba(16,185,129,0.08)' : undefined,
                transform: dragging ? 'scale(1.02)' : undefined,
                transition: 'all 0.2s ease',
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                style={{ display: 'none' }}
                onChange={(e) => { handleFiles(e.target.files); e.target.value = ''; }}
              />
              <div className="upload-icon"><FiCamera /></div>
              <p>{dragging ? '📥 Drop your images here!' : 'Click to upload or drag & drop'}</p>
              <span>PNG, JPG up to 10MB</span>
            </div>

            {/* Image Previews */}
            {images.length > 0 && (
              <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
                {images.map((img, i) => (
                  <div key={i} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: 10,
                    borderRadius: 'var(--radius-sm)',
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border)',
                    animation: 'fadeInUp 0.3s ease-out forwards',
                  }}>
                    <img
                      src={img.url}
                      alt={img.name}
                      style={{
                        width: 52,
                        height: 52,
                        objectFit: 'cover',
                        borderRadius: 8,
                        border: '1px solid var(--border)',
                      }}
                    />
                    <div style={{ flex: 1, overflow: 'hidden' }}>
                      <div style={{ fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {img.name}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 2 }}>
                        {formatSize(img.size)}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(i)}
                      style={{
                        background: 'rgba(239,68,68,0.15)',
                        border: 'none',
                        borderRadius: 8,
                        width: 32,
                        height: 32,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        color: '#f87171',
                        flexShrink: 0,
                        transition: 'all 0.2s ease',
                      }}
                      onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.3)'}
                      onMouseOut={(e) => e.currentTarget.style.background = 'rgba(239,68,68,0.15)'}
                    >
                      <FiX size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Interactive Map */}
            <div style={{ marginTop: 24 }}>
              <div className="card-title">
                📍 Pin Location on Map
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 400 }}>Click to place marker</span>
              </div>
              <div
                ref={mapRef}
                style={{
                  height: 220,
                  borderRadius: 'var(--radius-sm)',
                  overflow: 'hidden',
                  border: '1px solid var(--border)',
                }}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 24, justifyContent: 'center' }}>
              <FiUpload /> Submit Report
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
