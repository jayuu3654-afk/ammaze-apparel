"use client";

import { useState } from "react";
import { Ruler, X } from "lucide-react";

const SIZES = [
  { size: "XS", chest: "41\"", length: "26.5\"", shoulder: "19.5\"" },
  { size: "S", chest: "43\"", length: "27.5\"", shoulder: "20.5\"" },
  { size: "M", chest: "45\"", length: "28.5\"", shoulder: "21.5\"" },
  { size: "L", chest: "47\"", length: "29.5\"", shoulder: "22.5\"" },
  { size: "XL", chest: "49\"", length: "30.5\"", shoulder: "23.5\"" },
  { size: "XXL", chest: "51\"", length: "31.5\"", shoulder: "24.5\"" },
];

export default function SizeGuideModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center gap-1.5 text-xs text-neutral-400 underline underline-offset-4 transition hover:text-white"
      >
        <Ruler className="h-3.5 w-3.5" />
        Size Guide
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#0a0a0c] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                  Fit Architecture
                </p>
                <h3 className="mt-1 text-xl font-semibold">AMMAZE Size Guide</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Size Guide"
                className="rounded-full p-2 text-neutral-400 transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs text-neutral-400">
              All garments are cut with an intentional boxy, relaxed drape. Take your normal
              size for the signature silhouette, or size down for a closer fit.
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/10">
              <table className="w-full text-left text-sm">
                <thead className="bg-white/5 text-[11px] uppercase tracking-widest text-neutral-400">
                  <tr>
                    <th className="px-4 py-3">Size</th>
                    <th className="px-4 py-3">Chest</th>
                    <th className="px-4 py-3">Length</th>
                    <th className="px-4 py-3">Shoulder</th>
                  </tr>
                </thead>
                <tbody>
                  {SIZES.map((row) => (
                    <tr key={row.size} className="border-t border-white/10 text-neutral-200">
                      <td className="px-4 py-3 font-semibold text-white">{row.size}</td>
                      <td className="px-4 py-3">{row.chest}</td>
                      <td className="px-4 py-3">{row.length}</td>
                      <td className="px-4 py-3">{row.shoulder}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
