"use client";

import React, { useState } from "react";
import { MapPin, ExternalLink, X, Phone, Printer } from "lucide-react";
import { companyInfo } from "@/data/company-info";

export default function OfficeLocationMap() {
  const [pinOpen, setPinOpen] = useState(true);

  const googleMapsDirectUrl =
    "https://www.google.com/maps/search/?api=1&query=Wing+Fat+Industrial+Building+12+Wang+Tai+Road+Kowloon+Bay+Hong+Kong";

  return (
    <div className="mt-16 rounded-2xl overflow-hidden border border-surface-border shadow-sm">
      <div className="bg-surface-light p-4 border-b border-surface-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-bold text-navy">
          <MapPin className="w-4 h-4 text-crimson shrink-0" />
          <span>
            DAC Pacific Ltd., 308-309 ,3/F, Wing Fat Industrial Building, 12 Wang Tai Road, Kowloon, Hongkong.
          </span>
        </div>
        <span className="text-[11px] text-slate-muted">
          30 Minutes from Hongkong International Airport (HKG) Cargo Terminal
        </span>
      </div>

      <div className="relative w-full h-96 bg-slate-200">
        <iframe
          title="DAC Pacific Ltd. Hong Kong Location Map"
          src="https://maps.google.com/maps?q=22.3235,114.2055&t=&z=17&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        {/* Interactive Clickable Red Pin + DAC Pacific Ltd. Info Card */}
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <div className="relative flex flex-col items-center">
            {pinOpen && (
              <div className="pointer-events-auto mb-3 w-72 sm:w-80 bg-white rounded-xl shadow-2xl border border-surface-border p-4 text-left animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-crimson block">
                      Hong Kong Headquarters
                    </span>
                    <h4 className="text-sm font-extrabold text-navy">
                      DAC Pacific Ltd.
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPinOpen(false)}
                    aria-label="Close location details"
                    className="p-1 rounded-md text-slate-muted hover:text-navy hover:bg-surface-light transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="mt-2 space-y-1 text-xs text-slate-600 leading-relaxed">
                  <p className="font-semibold text-navy">Wing Fat Industrial Building</p>
                  <p>308-309 ,3/F, 12 Wang Tai Road, Kowloon, Hongkong.</p>
                  <p className="text-[11px] text-slate-500">
                    (30 Minutes from Hongkong International Airport (HKG) Cargo Terminal)
                  </p>
                </div>

                <div className="mt-2.5 pt-2.5 border-t border-surface-border flex flex-wrap items-center gap-3 text-[11px]">
                  <span className="inline-flex items-center gap-1 font-semibold text-navy">
                    <Phone className="w-3 h-3 text-crimson" />
                    {companyInfo.phoneDisplay}
                  </span>
                  <span className="inline-flex items-center gap-1 font-bold text-black">
                    <Printer className="w-3 h-3 text-crimson" />
                    Fax: {companyInfo.faxDisplay}
                  </span>
                </div>

                <a
                  href={googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-crimson hover:text-crimson-hover"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <button
              type="button"
              onClick={() => setPinOpen((prev) => !prev)}
              aria-label="DAC Pacific Ltd. Location Pin"
              className="pointer-events-auto group flex flex-col items-center focus:outline-none"
            >
              <span className="px-2.5 py-0.5 rounded-full bg-navy text-white text-[11px] font-bold shadow-md mb-1 group-hover:bg-crimson transition-colors">
                DAC Pacific Ltd.
              </span>
              <span className="w-9 h-9 rounded-full bg-crimson text-white shadow-xl border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform">
                <MapPin className="w-5 h-5 fill-white text-crimson" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
