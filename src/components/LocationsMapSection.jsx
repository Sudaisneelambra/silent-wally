import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { BUSINESS_LOCATIONS, buildDirectionsUrl } from "../data/businessLocations.js";

// Ensure Leaflet default marker assets resolve reliably in Vite dev & production builds
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const BRANCH_ICON = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41],
});

const DEFAULT_CENTER = [23.5, 51.5];

function MapViewportController({
  selectedLocation,
  locations,
  mapInstanceRef,
  onFlightReady,
}) {
  const map = useMap();

  useEffect(() => {
    mapInstanceRef.current = map;

    const container = map.getContainer();
    if (!container || typeof ResizeObserver === "undefined") return undefined;

    const observer = new ResizeObserver(() => {
      map.invalidateSize({ animate: false });
    });
    observer.observe(container);

    return () => observer.disconnect();
  }, [map, mapInstanceRef]);

  useEffect(() => {
    if (selectedLocation?.coordinates) {
      const { lat, lng } = selectedLocation.coordinates;
      const targetZoom = selectedLocation.zoom || 12;
      const mapHeight = map.getSize().y || 420;
      const isCompact = mapHeight < 380;

      // Shift the camera center north so the pin sits in the lower half of the map,
      // keeping the entire popup (details + horizontal godown photo) inside the map div.
      const verticalShift = selectedLocation.image ? (isCompact ? 78 : 112) : 55;
      const pinPoint = map.project([lat, lng], targetZoom);
      const offsetCenter = map.unproject(
        L.point(pinPoint.x, pinPoint.y - verticalShift),
        targetZoom
      );

      // Ensure no Leaflet popup is animating during flyTo zoom transitions
      map.closePopup();

      const dist = map.getCenter().distanceTo(offsetCenter);
      if (dist < 40 && map.getZoom() === targetZoom) {
        onFlightReady(selectedLocation.id);
        return undefined;
      }

      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        onFlightReady(selectedLocation.id);
      };

      map.once("moveend", finish);
      map.flyTo(offsetCenter, targetZoom, { duration: 0.65 });

      // Safety fallback in case moveend is skipped when already near target
      const timer = setTimeout(finish, 800);

      return () => {
        clearTimeout(timer);
        map.off("moveend", finish);
      };
    }

    map.closePopup();
    const validCoords = locations
      .filter((loc) => loc.coordinates)
      .map((loc) => [loc.coordinates.lat, loc.coordinates.lng]);

    if (validCoords.length > 0) {
      const bounds = L.latLngBounds(validCoords);
      map.fitBounds(bounds, { padding: [44, 44], animate: true });
    }
    return undefined;
  }, [map, selectedLocation, locations, onFlightReady]);

  return null;
}

export default function LocationsMapSection({ sectionRef }) {
  const [selectedId, setSelectedId] = useState(null);
  const [popupId, setPopupId] = useState(null);
  const mapInstanceRef = useRef(null);

  const selectedLocation = useMemo(
    () => BUSINESS_LOCATIONS.find((loc) => loc.id === selectedId) || null,
    [selectedId]
  );

  const popupLocation = useMemo(
    () => BUSINESS_LOCATIONS.find((loc) => loc.id === popupId) || null,
    [popupId]
  );

  const handleSelectLocation = useCallback((loc) => {
    setPopupId(null); // Unmount previous popup cleanly before flying/zooming
    setSelectedId(loc.id);
  }, []);

  const handleResetAll = useCallback(() => {
    setPopupId(null);
    setSelectedId(null);
  }, []);

  const handleFlightReady = useCallback((id) => {
    setPopupId((prev) => (prev === id ? prev : id));
  }, []);

  const handleZoomIn = useCallback(() => {
    mapInstanceRef.current?.zoomIn();
  }, []);

  const handleZoomOut = useCallback(() => {
    mapInstanceRef.current?.zoomOut();
  }, []);

  const popupDirectionsUrl = popupLocation ? buildDirectionsUrl(popupLocation.coordinates) : null;

  return (
    <section
      ref={sectionRef}
      id="locations"
      className="company-section locations-section"
      aria-label="Regional Presence Across Saudi Arabia, Qatar, Oman and UAE"
    >
      <div className="section-inner">
        <div className="section-header split">
          <div>
            <span className="section-eyebrow">MAIN GODOWNS • REGIONAL NETWORK</span>
            <h2 className="section-title">Our Main Godowns Across 4 GCC Countries</h2>
            <p className="section-lead">
              Select a godown or click any marker to view the warehouse photo, contact number,
              and location. Close the popup to return to all godowns.
            </p>
          </div>

          <div className="map-toolbar-actions">
            <button
              type="button"
              className="btn-ghost map-zoom-btn"
              onClick={handleZoomIn}
              aria-label="Zoom in map"
            >
              + Zoom In
            </button>
            <button
              type="button"
              className="btn-ghost map-zoom-btn"
              onClick={handleZoomOut}
              aria-label="Zoom out map"
            >
              − Zoom Out
            </button>
            {selectedLocation && (
              <button type="button" className="btn-ghost" onClick={handleResetAll}>
                Show All Godowns
              </button>
            )}
          </div>
        </div>

        <div className="locations-layout">
          {/* Interactive OpenStreetMap via Leaflet */}
          <div className="map-stage">
            <MapContainer
              center={DEFAULT_CENTER}
              zoom={5}
              minZoom={2}
              maxZoom={18}
              scrollWheelZoom
              doubleClickZoom
              touchZoom
              zoomControl
              className="leaflet-map-canvas"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <MapViewportController
                selectedLocation={selectedLocation}
                locations={BUSINESS_LOCATIONS}
                mapInstanceRef={mapInstanceRef}
                onFlightReady={handleFlightReady}
              />

              {BUSINESS_LOCATIONS.map((loc) => {
                if (!loc.coordinates) return null;
                return (
                  <Marker
                    key={loc.id}
                    position={[loc.coordinates.lat, loc.coordinates.lng]}
                    icon={BRANCH_ICON}
                    eventHandlers={{
                      click: () => handleSelectLocation(loc),
                    }}
                  />
                );
              })}

              {/* Single controlled Popup mounted only once map flight completes */}
              {popupLocation?.coordinates && (
                <Popup
                  key={popupLocation.id}
                  position={[popupLocation.coordinates.lat, popupLocation.coordinates.lng]}
                  offset={[0, -34]}
                  className="sv-leaflet-popup"
                  closeButton={false}
                  closeOnClick={false}
                  autoPan
                  autoPanPadding={[16, 16]}
                  maxWidth={320}
                >
                  <div className="map-info-window">
                    <div className="info-win-body">
                      <div className="info-win-header">
                        <span className="info-win-flag" aria-hidden="true">
                          {popupLocation.flag}
                        </span>
                        <div className="info-win-title-wrap">
                          <span className="info-win-country">{popupLocation.country}</span>
                          <h4 className="info-win-branch">{popupLocation.branchName}</h4>
                        </div>
                        <button
                          type="button"
                          className="info-win-close"
                          onClick={handleResetAll}
                          aria-label="Close popup and show all godowns"
                        >
                          ✕
                        </button>
                      </div>

                      <p className="info-win-address">{popupLocation.address}</p>

                      {popupLocation.phone && (
                        <p className="info-win-phone">
                          <span>Contact: </span>
                          <a href={`tel:${popupLocation.phone.replace(/\s+/g, "")}`}>
                            {popupLocation.phone}
                          </a>
                          {popupLocation.phoneUnverified && (
                            <em className="info-win-note"> (verify before launch)</em>
                          )}
                        </p>
                      )}

                      {popupLocation.isPlaceholder && (
                        <p className="info-win-placeholder">
                          Approximate country pin — share direct pin link to refine.
                        </p>
                      )}

                      <div className="info-win-actions">
                        {popupDirectionsUrl && (
                          <a
                            className="info-win-directions"
                            href={popupDirectionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Get Directions ↗
                          </a>
                        )}
                        <button
                          type="button"
                          className="info-win-reset"
                          onClick={handleResetAll}
                        >
                          All Godowns
                        </button>
                      </div>
                    </div>

                    {popupLocation.image && (
                      <div className="info-win-photo-wrap">
                        <img
                          src={popupLocation.image}
                          alt={`${popupLocation.branchName} godown`}
                          className="info-win-photo"
                        />
                      </div>
                    )}
                  </div>
                </Popup>
              )}
            </MapContainer>
          </div>

          {/* Location Selection Panel */}
          <aside className="location-panel" aria-label="Main godown locations">
            <div className="panel-header">
              <span className="panel-title">Select Main Godown</span>
              <span className="panel-count">{BUSINESS_LOCATIONS.length} Locations</span>
            </div>

            <div className="location-cards-list">
              {BUSINESS_LOCATIONS.map((loc) => {
                const isSelected = loc.id === selectedId;
                const directionsUrl = buildDirectionsUrl(loc.coordinates);

                return (
                  <article
                    key={loc.id}
                    className={`location-card ${isSelected ? "active" : ""}`}
                  >
                    <button
                      type="button"
                      className="location-card-trigger"
                      onClick={() =>
                        isSelected ? handleResetAll() : handleSelectLocation(loc)
                      }
                      aria-pressed={isSelected}
                    >
                      <div className="location-card-head">
                        <span className="location-flag" aria-hidden="true">
                          {loc.flag}
                        </span>
                        <div className="location-meta">
                          <strong>{loc.shortLabel}</strong>
                          <span>{loc.branchName}</span>
                        </div>
                        <span className="location-view-pill">
                          {isSelected ? "Close ✕" : "View Location"}
                        </span>
                      </div>
                    </button>

                    {isSelected && (
                      <div className="location-card-body">
                        <p className="location-address">{loc.address}</p>
                        {loc.phone && (
                          <p className="location-phone">
                            Tel:{" "}
                            <a href={`tel:${loc.phone.replace(/\s+/g, "")}`}>{loc.phone}</a>
                          </p>
                        )}
                        {directionsUrl && (
                          <div className="location-card-actions">
                            <button
                              type="button"
                              className="btn-ghost tiny"
                              onClick={handleResetAll}
                            >
                              All Godowns
                            </button>
                            <a
                              className="btn-primary small"
                              href={directionsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Get Directions ↗
                            </a>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
