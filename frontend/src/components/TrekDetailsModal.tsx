import React, { useEffect, useState } from 'react';
import { X, Calendar, MapPin, Flag, ShieldCheck, ExternalLink } from 'lucide-react';
import { apiClient, type ApiResponse } from '../api/client';
import { ReportModal } from './ReportModal';
import type { TrekListingDetail } from '../types/trek';

interface TrekDetailsModalProps {
  trekId: string | null;
  onClose: () => void;
  onViewOrganizer?: (organizerId: string) => void;
}

export const TrekDetailsModal: React.FC<TrekDetailsModalProps> = ({ trekId, onClose, onViewOrganizer }) => {
  const [trek, setTrek] = useState<TrekListingDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [reportModalOpen, setReportModalOpen] = useState(false);

  useEffect(() => {
    if (trekId) {
      setLoading(true);
      apiClient
        .get<ApiResponse<TrekListingDetail>>(`/treks/${trekId}`)
        .then((res) => {
          if (res.data.success) {
            setTrek(res.data.data);
          }
        })
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [trekId]);

  if (!trekId || !trek) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="p-6 border-b border-slate-800 bg-slate-900/60">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                  {trek.difficulty}
                </span>
                {onViewOrganizer ? (
                  <button
                    onClick={() => onViewOrganizer(trek.organizer.id)}
                    className="text-xs text-brand-400 hover:text-brand-300 hover:underline flex items-center gap-1 font-medium"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>By {trek.organizer.organizerName}</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                ) : (
                  <span className="text-xs text-slate-400">By {trek.organizer.organizerName}</span>
                )}
              </div>
              <h2 className="text-2xl font-bold text-white">{trek.title}</h2>
              <div className="flex items-center gap-4 text-xs text-slate-400 mt-2">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  {trek.destination}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                  {trek.durationDays} Days Itinerary
                </span>
                <span className="flex items-center gap-1 text-emerald-400 font-semibold">
                  Starting at ₹{trek.startingPrice?.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setReportModalOpen(true)}
                className="text-slate-500 hover:text-rose-400 p-1.5 rounded-lg hover:bg-slate-800 transition"
                title="Report Listing"
              >
                <Flag className="w-4 h-4" />
              </button>
              <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {loading ? (
            <div className="text-center py-12 text-slate-400">Loading details...</div>
          ) : (
            <>
              {/* Description */}
              {trek.description && (
                <div className="bg-slate-800/40 border border-slate-800 rounded-xl p-4 text-sm text-slate-300">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Trek Overview & Route
                  </h4>
                  <p className="whitespace-pre-line leading-relaxed">{trek.description}</p>
                </div>
              )}

              {/* Verified Organizer Trust Card */}
              <div className="bg-gradient-to-r from-surface-900 to-surface-850 border border-brand-500/30 rounded-xl p-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-white flex items-center gap-1.5">
                      {trek.organizer.organizerName}
                      <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800/80 px-1.5 rounded">
                        VERIFIED
                      </span>
                    </h5>
                    <p className="text-[11px] text-surface-400 mt-0.5">
                      IMF & Tourism Licensed • High Altitude Oxygen • Certified Medical Guides
                    </p>
                  </div>
                </div>
                {onViewOrganizer && (
                  <button
                    onClick={() => onViewOrganizer(trek.organizer.id)}
                    className="shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-surface-800 hover:bg-surface-700 text-brand-300 hover:text-white border border-surface-700 transition"
                  >
                    View Agency Profile →
                  </button>
                )}
              </div>

              {/* Scheduled Departure Batches */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Upcoming Scheduled Departures
                </h4>
                {trek.departures && trek.departures.length > 0 ? (
                  <div className="space-y-2.5">
                    {trek.departures.map((d) => (
                      <div
                        key={d.id}
                        className="bg-slate-800/60 border border-slate-700/60 p-4 rounded-xl flex items-center justify-between"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-white">
                              {d.startDate} to {d.endDate}
                            </span>
                            <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-1.5 py-0.2 rounded font-medium">
                              {d.departureStatus}
                            </span>
                          </div>
                          <span className="text-xs text-slate-400">
                            Available Capacity: {d.availableSlots} of {d.capacity} slots left
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-lg font-bold text-white">₹{d.price.toLocaleString()}</span>
                          <span className="block text-[10px] text-slate-400">Per Person</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">No scheduled departures published yet.</p>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      <ReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        targetType="ORGANIZER"
        targetId={trek.organizer.id}
        targetTitle={`${trek.title} (${trek.organizer.organizerName})`}
      />
    </div>
  );
};
