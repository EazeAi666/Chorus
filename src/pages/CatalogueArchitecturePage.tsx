import { Disc, ShieldCheck, Sparkles } from 'lucide-react';
import { MOCK_CATALOGUE_PROVIDERS } from '../data/mockData';

export function CatalogueArchitecturePage() {
  return (
    <div className="space-y-8">
      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#29204D] via-[#161727] to-[#10111D] p-6 sm:p-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#36C9E8]/15 px-3 py-1 text-xs font-semibold text-[#36C9E8]">
            <Disc className="h-3.5 w-3.5" />
            <span>Authorized Audio Streaming Architecture</span>
          </div>
          <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">
            CHORUS Music Catalogue Architecture
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#A5A8B8]">
            CHORUS is built with a decoupled music-provider architecture designed to integrate securely with licensed record labels, independent distributors, and direct-to-artist distribution networks across Africa and worldwide.
          </p>
        </div>
      </section>

      {/* Architecture Overview */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/8 bg-[#161727] p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#29204D] text-[#36C9E8]">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-base font-semibold text-white">
            1. Rights & Licensing Verification
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#A5A8B8]">
            Discovering or displaying track metadata in our discovery catalog does not grant audio streaming rights. Full-track streaming requires cryptographic clearance against active distributor licensing APIs.
          </p>
        </div>

        <div className="rounded-2xl border border-white/8 bg-[#161727] p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#29204D] text-[#9668FF]">
            <Disc className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-base font-semibold text-white">
            2. Distributor Gateway
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#A5A8B8]">
            Our backend gateway interfaces with Pan-African and international distributors for automated royalty accounting, ISRC verification, and high-fidelity audio stream delivery.
          </p>
        </div>

        <div className="rounded-2xl border border-white/8 bg-[#161727] p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#29204D] text-[#36C9E8]">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="mt-4 font-display text-base font-semibold text-white">
            3. Independent Creator Portals
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#A5A8B8]">
            Independent artists across Lagos, Accra, Johannesburg, Nairobi, and beyond retain 100% sovereignty while securely uploading authorized stems and press kits.
          </p>
        </div>
      </div>

      {/* Registered Provider Gateways */}
      <section aria-labelledby="providers-heading" className="rounded-2xl border border-white/10 bg-[#161727] p-6">
        <h2 id="providers-heading" className="font-display text-xl font-semibold text-white">
          Provider Registry & Integration Status
        </h2>
        <p className="mt-1 text-xs text-[#A5A8B8]">
          List of prospective and architecture-ready catalog providers connected to the CHORUS testbed.
        </p>

        <div className="mt-6 divide-y divide-white/8">
          {MOCK_CATALOGUE_PROVIDERS.map((prov) => (
            <div key={prov.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {prov.name}
                </p>
                <p className="text-xs text-[#A5A8B8]">
                  {prov.type} · Territories: {prov.territories} · Catalog: {prov.catalogSize}
                </p>
              </div>
              <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                prov.status === 'Authorized Architecture Ready'
                  ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
              }`}>
                {prov.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
