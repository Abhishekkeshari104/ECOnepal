import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { renderToStaticMarkup } from 'react-dom/server';
import { Clock3, Crosshair, MapPin, Truck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { WasteReport, CollectorProfile, ReportStatus } from '../../types';

interface LeafletMapProps {
  // Mode 1: Location picker (Citizen report form)
  selectableLocation?: { latitude: number; longitude: number };
  onSelectLocation?: (coords: { latitude: number; longitude: number }) => void;
  isPickerMode?: boolean;

  // Mode 2: Operations / Fleet Map (Admin & Multi-report view)
  reports?: WasteReport[];
  collectors?: CollectorProfile[];
  onReportClick?: (report: WasteReport) => void;

  // Mode 3: Route view (Collector navigation)
  collectorLocation?: { latitude: number; longitude: number };
  targetReport?: WasteReport;

  // Styling
  height?: string;
  className?: string;
  zoom?: number;
}

// Status color palette for municipal GIS markers
const GIS_STATUS_CONFIG: Record<
  string,
  { bg: string; ring: string; label: string; group: 'unverified' | 'assigned' | 'progress' | 'cleaned' }
> = {
  SUBMITTED: { bg: '#D97706', ring: '#FDE68A', label: 'Submitted', group: 'unverified' },
  UNDER_REVIEW: { bg: '#B45309', ring: '#FDE68A', label: 'Under Review', group: 'unverified' },
  VERIFIED: { bg: '#064E3B', ring: '#D1FAE5', label: 'Verified', group: 'assigned' },
  ASSIGNED: { bg: '#047857', ring: '#A7F3D0', label: 'Assigned', group: 'assigned' },
  COLLECTOR_EN_ROUTE: { bg: '#059669', ring: '#D1FAE5', label: 'In Progress', group: 'progress' },
  COLLECTED: { bg: '#166534', ring: '#BBF7D0', label: 'Cleaned', group: 'cleaned' },
  VERIFIED_COMPLETED: { bg: '#14532D', ring: '#86EFAC', label: 'Completed', group: 'cleaned' },
  REJECTED: { bg: '#BE123C', ring: '#FECDD3', label: 'Rejected', group: 'unverified' },
  CANCELLED: { bg: '#64748B', ring: '#E2E8F0', label: 'Cancelled', group: 'unverified' },
};

const renderMapIcon = (Icon: LucideIcon) =>
  renderToStaticMarkup(<Icon size={16} strokeWidth={1.75} aria-hidden="true" />);

const truckIcon = renderMapIcon(Truck);
const locationIcon = renderMapIcon(MapPin);
const clockIcon = renderMapIcon(Clock3);

export const LeafletMap: React.FC<LeafletMapProps> = ({
  selectableLocation,
  onSelectLocation,
  isPickerMode = false,
  reports = [],
  collectors = [],
  onReportClick,
  collectorLocation,
  targetReport,
  height = '400px',
  className = '',
  zoom = 13,
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);

  // Default center: Kalaiya, Bara (27.0304, 84.9065)
  const defaultLat = selectableLocation?.latitude || targetReport?.location.latitude || 27.0304;
  const defaultLng = selectableLocation?.longitude || targetReport?.location.longitude || 84.9065;

  const handleRecenter = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([27.0304, 84.9065], 13);
    }
  };

  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [defaultLat, defaultLng],
        zoom: zoom,
        zoomControl: false, // We place a cleaner municipal zoom control or custom buttons
      });

      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // CartoDB Voyager clean tiles
      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
        maxZoom: 19,
      }).addTo(map);

      markersLayerRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;

      // Handle map clicks in picker mode
      if (isPickerMode && onSelectLocation) {
        map.on('click', (e: L.LeafletMouseEvent) => {
          onSelectLocation({
            latitude: Number(e.latlng.lat.toFixed(5)),
            longitude: Number(e.latlng.lng.toFixed(5)),
          });
        });
      }
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update markers and view dynamically
  useEffect(() => {
    const map = mapInstanceRef.current;
    const markersLayer = markersLayerRef.current;
    if (!map || !markersLayer) return;

    markersLayer.clearLayers();

    // 1. Citizen Picker Mode
    if (isPickerMode && selectableLocation) {
      const pickerIcon = L.divIcon({
        className: 'custom-picker-pin',
        html: `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center; transform: translate(-50%, -100%);">
            <div style="background: #064e3b; color: white; padding: 2px 7px; border-radius: 4px; font-size: 10px; font-weight: 700; letter-spacing: 0.025em; white-space: nowrap; margin-bottom: 2px; border: 1px solid rgba(255,255,255,0.4);">
              TARGET INCIDENT
            </div>
            <div style="width: 22px; height: 22px; background: #064e3b; border: 2px solid white; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center;">
              <div style="width: 6px; height: 6px; background: white; border-radius: 50%; transform: rotate(45deg);"></div>
            </div>
          </div>
        `,
        iconSize: [0, 0],
      });

      const marker = L.marker([selectableLocation.latitude, selectableLocation.longitude], {
        icon: pickerIcon,
        draggable: true,
      }).addTo(markersLayer);

      marker.on('dragend', () => {
        const pos = marker.getLatLng();
        if (onSelectLocation) {
          onSelectLocation({
            latitude: Number(pos.lat.toFixed(5)),
            longitude: Number(pos.lng.toFixed(5)),
          });
        }
      });

      map.setView([selectableLocation.latitude, selectableLocation.longitude], 15);
      return;
    }

    // 2. Collector Route Navigation View
    if (targetReport) {
      const targetCfg = GIS_STATUS_CONFIG[targetReport.status] || GIS_STATUS_CONFIG.SUBMITTED;
      const targetIcon = L.divIcon({
        className: 'route-target-pin',
        html: `
          <div style="position: relative; display: flex; flex-direction: column; align-items: center; transform: translate(-50%, -100%);">
            <div style="background-color: ${targetCfg.bg}; color: white; padding: 2px 6px; border-radius: 4px; font-size: 10px; font-weight: 700; margin-bottom: 2px; font-family: monospace; border: 1px solid rgba(255,255,255,0.3);">
              ${targetReport.reportCode}
            </div>
            <div style="width: 22px; height: 22px; background: ${targetCfg.bg}; border: 2px solid white; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center;">
              <div style="width: 6px; height: 6px; background: white; border-radius: 50%; transform: rotate(45deg);"></div>
            </div>
          </div>
        `,
        iconSize: [0, 0],
      });

      L.marker([targetReport.location.latitude, targetReport.location.longitude], { icon: targetIcon })
        .addTo(markersLayer)
        .bindPopup(`
          <div style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; line-height: 1.4; padding: 2px;">
            <div style="font-family: monospace; font-weight: 700; color: #166534; font-size: 13px;">${targetReport.reportCode}</div>
            <div style="margin-top: 4px; color: #334155;"><strong>Category:</strong> ${targetReport.wasteCategory}</div>
            <div style="color: #334155;"><strong>Location:</strong> ${targetReport.location.address}</div>
            <div style="color: #334155;"><strong>Priority:</strong> ${targetReport.urgency}</div>
          </div>
        `);

      // Collector Vehicle Marker
      if (collectorLocation) {
        const vehicleIcon = L.divIcon({
          className: 'route-vehicle-pin',
          html: `
            <div style="transform: translate(-50%, -50%); width: 28px; height: 28px; background: #064e3b; border: 2px solid white; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: white;">
              ${truckIcon}
            </div>
          `,
          iconSize: [0, 0],
        });

        L.marker([collectorLocation.latitude, collectorLocation.longitude], { icon: vehicleIcon })
          .addTo(markersLayer)
          .bindPopup('<strong style="font-family: sans-serif; font-size: 12px;">Assigned Ward Vehicle</strong><br/><span style="font-size: 11px; color: #166534;">En route to site</span>');

        // Draw direct connection / route polyline
        const latlngs: [number, number][] = [
          [collectorLocation.latitude, collectorLocation.longitude],
          [targetReport.location.latitude, targetReport.location.longitude],
        ];
        L.polyline(latlngs, {
          color: '#166534',
          weight: 3,
          dashArray: '5, 8',
          opacity: 0.9,
        }).addTo(markersLayer);

        const bounds = L.latLngBounds(latlngs);
        map.fitBounds(bounds, { padding: [50, 50] });
      } else {
        map.setView([targetReport.location.latitude, targetReport.location.longitude], 15);
      }
      return;
    }

    // 3. Multi-Report GIS Dot Markers (Prompt Section 12)
    const points: [number, number][] = [];

    reports.forEach((rep) => {
      const { latitude, longitude } = rep.location;
      if (!latitude || !longitude) return;

      points.push([latitude, longitude]);
      const cfg = GIS_STATUS_CONFIG[rep.status] || GIS_STATUS_CONFIG.SUBMITTED;

      // Clean GIS dot marker with white border and outer halo
      const markerHtml = `
        <div style="transform: translate(-50%, -50%); cursor: pointer; display: flex; align-items: center; justify-content: center;">
          <div style="width: 14px; height: 14px; background: ${cfg.bg}; border: 2px solid #FFFFFF; border-radius: 50%; outline: 1px solid ${cfg.ring}; display: flex; align-items: center; justify-content: center;">
          </div>
        </div>
      `;

      const icon = L.divIcon({
        className: 'gis-dot-marker',
        html: markerHtml,
        iconSize: [0, 0],
      });

      const m = L.marker([latitude, longitude], { icon }).addTo(markersLayer);

      m.on('click', () => {
        if (onReportClick) onReportClick(rep);
      });

      // Municipal rich popup format
      const formattedTime = new Date(rep.createdAt).toLocaleString(undefined, {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      m.bindPopup(`
        <div style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px; min-width: 210px; padding: 2px;">
          <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #E2E8F0; padding-bottom: 4px; margin-bottom: 6px;">
            <span style="font-family: monospace; font-weight: 700; color: #166534; font-size: 13px;">${rep.reportCode}</span>
            <span style="font-size: 10px; font-weight: 600; padding: 2px 6px; border-radius: 4px; background: ${cfg.ring}; color: ${cfg.bg}; border: 1px solid ${cfg.bg}40;">
              ${cfg.label}
            </span>
          </div>

          <div style="color: #0F172A; font-weight: 600; font-size: 12px; margin-bottom: 2px;">
            ${rep.wasteCategory} <span style="font-size: 11px; font-weight: 400; color: #64748B;">(${rep.urgency} Urgency)</span>
          </div>

          <div style="color: #475569; font-size: 11px; margin-bottom: 4px;">
            <span style="display:inline-flex;align-items:center;gap:4px;">${locationIcon} Ward ${rep.location.wardNumber || '1'} • ${rep.location.address}</span>
          </div>

          <div style="color: #64748B; font-size: 10px; margin-bottom: 8px;">
            <span style="display:inline-flex;align-items:center;gap:4px;">${clockIcon} Reported: ${formattedTime}</span>
          </div>

          <p style="color: #334155; font-size: 11px; margin: 0 0 8px 0; line-height: 1.35; max-height: 48px; overflow: hidden;">
            ${rep.description.substring(0, 80)}${rep.description.length > 80 ? '...' : ''}
          </p>

          <button
            onclick="window.__openReportDetail && window.__openReportDetail('${rep.id}')"
            style="width: 100%; padding: 5px 8px; background: #064e3b; color: white; border: none; border-radius: 4px; font-size: 11px; font-weight: 600; cursor: pointer; text-align: center;"
          >
            Inspect Case Details →
          </button>
        </div>
      `);
    });

    // Collector Vehicles Layer
    collectors.forEach((col) => {
      if (!col.currentLocation) return;
      points.push([col.currentLocation.latitude, col.currentLocation.longitude]);

      const colIcon = L.divIcon({
        className: 'collector-fleet-pin',
        html: `
          <div style="transform: translate(-50%, -50%); width: 28px; height: 28px; background: #064e3b; border: 2px solid white; border-radius: 6px; display: flex; align-items: center; justify-content: center; color: white;">
              ${truckIcon}
          </div>
        `,
        iconSize: [0, 0],
      });

      L.marker([col.currentLocation.latitude, col.currentLocation.longitude], { icon: colIcon })
        .addTo(markersLayer)
        .bindPopup(`
          <div style="font-family: 'Plus Jakarta Sans', sans-serif; font-size: 12px;">
            <div style="font-weight: 700; color: #166534;">${col.name}</div>
            <div style="color: #475569; font-size: 11px;">Plate: ${col.vehicleNumber}</div>
            <div style="color: #64748B; font-size: 10px;">Zone: Ward ${col.wardNumber} • ${col.status}</div>
          </div>
        `);
    });

    if (points.length > 0 && !targetReport) {
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 15 });
    }
  }, [selectableLocation, isPickerMode, reports, collectors, targetReport, collectorLocation]);

  // Provide global hook for popup button click
  useEffect(() => {
    (window as any).__openReportDetail = (reportId: string) => {
      const found = reports.find((r) => r.id === reportId);
      if (found && onReportClick) {
        onReportClick(found);
      }
    };
    return () => {
      delete (window as any).__openReportDetail;
    };
  }, [reports, onReportClick]);

  return (
    <div
      id="leaflet-map-wrapper"
      className={`relative w-full rounded-lg overflow-hidden border border-slate-200 z-0 ${className}`}
      style={{ height }}
    >
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Municipal GIS Floating Controls & Legend (Prompt Section 12) */}
      {!isPickerMode && (
        <div className="absolute top-2.5 right-2.5 z-400 flex flex-col gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={handleRecenter}
            className="px-2.5 py-1.5 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold rounded border border-slate-300 transition-colors flex items-center gap-1.5 cursor-pointer"
            title="Recenter view on Kalaiya, Bara"
          >
            <Crosshair className="w-4 h-4 text-emerald-950" /> Re-center Kalaiya
          </button>
        </div>
      )}

      {/* Municipal GIS Legend Bar (Prompt Section 12) */}
      {!isPickerMode && reports.length > 0 && (
        <div className="absolute bottom-2.5 left-2.5 z-400 bg-white border border-slate-300 rounded px-2.5 py-1.5 text-[11px] flex items-center gap-3 flex-wrap">
          <span className="font-semibold text-slate-700 text-[10px] uppercase tracking-wider">GIS Layer:</span>
          <span className="inline-flex items-center gap-1 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-600 border border-amber-300 inline-block" />
            <span>Unverified</span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-950 border border-emerald-300 inline-block" />
            <span>Assigned</span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 border border-emerald-300 inline-block" />
            <span>In Progress</span>
          </span>
          <span className="inline-flex items-center gap-1 text-slate-700">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-800 border border-emerald-300 inline-block" />
            <span>Cleaned</span>
          </span>
          {collectors.length > 0 && (
            <span className="inline-flex items-center gap-1 text-slate-700">
              <span className="inline-flex items-center text-emerald-950">{truckIcon}</span>
              <span>Vehicle</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
