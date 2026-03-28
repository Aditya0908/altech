"use client";

import { Terminal, MapPin, Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-black px-4 md:px-8 lg:px-16 py-12 md:py-16">
      <div className="max-w-7xl mx-auto">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 mb-12">
          {/* Brand */}
          <div>
            <span className="font-mono text-sm tracking-[0.3em] text-orange font-bold">
              ALTECH
            </span>
            <p className="mt-3 font-mono text-[10px] tracking-[0.15em] text-text-dim uppercase leading-5">
              Alternative Technologies
              <br />
              Engineering the Unconventional
            </p>
            <div className="mt-4 w-12 h-px bg-orange" />
          </div>

          {/* Contact */}
          <div>
            <span className="mono-label text-[9px] text-text-secondary mb-4 block">
              CONTACT
            </span>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-3 h-3 text-text-dim" />
                <span className="font-mono text-[10px] text-text-secondary tracking-wider">
                  SECTOR 7, INDUSTRIAL ZONE
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3 h-3 text-text-dim" />
                <span className="font-mono text-[10px] text-text-secondary tracking-wider">
                  CONTROL@ALTECH.SYSTEMS
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3 h-3 text-text-dim" />
                <span className="font-mono text-[10px] text-text-secondary tracking-wider">
                  +1.800.ALT.TECH
                </span>
              </div>
            </div>
          </div>

          {/* System */}
          <div>
            <span className="mono-label text-[9px] text-text-secondary mb-4 block">
              SYSTEM
            </span>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Terminal className="w-3 h-3 text-green" />
                <span className="font-mono text-[10px] text-green tracking-wider">
                  ALL SYSTEMS NOMINAL
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-green rounded-full" />
                </div>
                <span className="font-mono text-[10px] text-text-dim tracking-wider">
                  UPTIME: 99.97%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-green rounded-full" />
                </div>
                <span className="font-mono text-[10px] text-text-dim tracking-wider">
                  VERSION: 4.2.1
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="mono-label text-[8px] text-text-dim">
            © 2025 ALTERNATIVE TECHNOLOGIES. ALL RIGHTS RESERVED.
          </span>
          <span className="mono-label text-[7px] text-text-dim">
            INTERFACE v4.2.1 // CLEARANCE: PUBLIC // CLASS: UNCLASSIFIED
          </span>
        </div>
      </div>
    </footer>
  );
}
