import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useIssues } from '../context/IssueContext';
import IssueModal from '../components/IssueModal';
import './MapPage.css';

// Fix for default Leaflet marker icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icon creator based on category
const getCustomIcon = (category) => {
  let color = '#94a3b8'; // default
  switch (category) {
    case 'infrastructure': color = '#ef4444'; break;
    case 'sanitation': color = '#f59e0b'; break;
    case 'safety': color = '#3b82f6'; break;
    case 'greenery': color = '#10b981'; break;
  }
  
  const markerHtmlStyles = `
    background-color: ${color};
    width: 20px;
    height: 20px;
    display: block;
    left: -10px;
    top: -10px;
    position: relative;
    border-radius: 50%;
    border: 2px solid #FFFFFF;
    box-shadow: 0 0 10px ${color};
  `;

  return L.divIcon({
    className: 'custom-pin',
    iconAnchor: [0, 0],
    popupAnchor: [0, -10],
    html: `<span style="${markerHtmlStyles}"><span class="pin-pulse" style="background-color: ${color}"></span></span>`
  });
};

function ClickHandler({ setPendingCoords, setIsModalOpen }) {
  useMapEvents({
    click(e) {
      setPendingCoords({ lat: e.latlng.lat, lng: e.latlng.lng });
      setIsModalOpen(true);
    },
  });
  return null;
}

export default function MapPage() {
  const { issues, addIssue } = useIssues();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [pendingCoords, setPendingCoords] = useState({ lat: 19.0760, lng: 72.8777 });
  const mapCenter = [19.0760, 72.8777]; // Mumbai

  return (
    <motion.div 
      className="page-container map-page"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="map-wrapper glass-panel leaflet-container-wrapper">
        <MapContainer 
          center={mapCenter} 
          zoom={12} 
          style={{ width: '100%', height: '100%', background: '#0a0f1c' }}
          zoomControl={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          <ClickHandler setPendingCoords={setPendingCoords} setIsModalOpen={setIsModalOpen} />
          
          {issues.map(issue => {
            // Support both old {x,y} format and new {lat,lng} format
            const lat = issue.lat ?? issue.y ?? 19.0760;
            const lng = issue.lng ?? issue.x ?? 72.8777;
            
            return (
              <Marker 
                key={issue.id} 
                position={[lat, lng]} 
                icon={getCustomIcon(issue.category)}
              >
                <Popup className="dark-popup">
                  <div className="popup-content">
                    <h4 style={{ margin: '0 0 4px 0', color: '#fff' }}>{issue.title}</h4>
                    <span style={{ fontSize: '11px', textTransform: 'uppercase', color: '#94a3b8' }}>
                      {issue.category} • {issue.status}
                    </span>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
        
        <div className="map-controls glass-panel" style={{ zIndex: 1000, pointerEvents: 'none' }}>
          <p>Drag to pan • Scroll to zoom • Click map to report</p>
        </div>

        <button 
          className="fab-report glow-cyan" 
          onClick={() => {
            setPendingCoords({ lat: mapCenter[0], lng: mapCenter[1] });
            setIsModalOpen(true);
          }}
          style={{ zIndex: 1000 }}
        >
          <Plus size={24} />
          <span>Report Issue</span>
        </button>
      </div>

      <IssueModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(data) => {
          // data contains title, category, x (which is lat), y (which is lng) based on old modal
          addIssue({
            title: data.title,
            category: data.category,
            lat: pendingCoords.lat,
            lng: pendingCoords.lng
          });
          setIsModalOpen(false);
        }}
        defaultCoordinates={{ x: pendingCoords.lat, y: pendingCoords.lng }}
      />
    </motion.div>
  );
}
