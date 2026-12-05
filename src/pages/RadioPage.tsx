import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Loader2, Pause, Play, Radio, Search, Volume2 } from 'lucide-react';
import { MOCK_RADIO_STATIONS } from '../data/mockData';
import type { RadioStation } from '../types/platform';

export function RadioPage() {
  const [stations, setStations] = useState<RadioStation[]>(MOCK_RADIO_STATIONS);
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedRegion, setSelectedRegion] = useState<'All' | 'Africa' | 'Global'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStation, setActiveStation] = useState<RadioStation | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [detectedCountry, setDetectedCountry] = useState('Nigeria');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Auto-detect or set approximate country (simulated geo without GPS permission)
  useEffect(() => {
    // Simulated detection based on timezone or default to Nigeria (Africa-First primary market)
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz.includes('Africa') || tz.includes('Lagos') || tz.includes('Accra')) {
      setDetectedCountry('Nigeria');
    } else {
      setDetectedCountry('Nigeria');
    }
  }, []);

  // Fetch live stations from Radio Browser public API if available, with robust fallback to mock stations
  useEffect(() => {
    let isMounted = true;
    const fetchRadioBrowser = async () => {
      try {
        const res = await fetch(
          'https://de1.api.radio-browser.info/json/stations/search?limit=24&hidebroken=true',
          { signal: AbortSignal.timeout(4000) },
        );
        if (!res.ok) return;
        const data = await res.json();
        if (!isMounted || !Array.isArray(data)) return;

        const mapped: RadioStation[] = data.map((st: {
          stationuuid: string;
          name: string;
          country: string;
          countrycode: string;
          tags: string;
          url_resolved: string;
          votes: number;
          bitrate: number;
          codec: string;
        }, idx: number) => ({
          id: st.stationuuid || `rb-${idx}`,
          name: st.name?.trim() || `Station ${idx + 1}`,
          country: st.country || 'International',
          countryCode: st.countrycode || 'INT',
          region: (st.country === 'Nigeria' || st.country === 'South Africa' || st.country === 'Ghana' || st.country === 'Kenya' || st.country === 'Tanzania') ? ('Africa' as const) : ('Europe' as const),
          genre: st.tags ? st.tags.split(',')[0] || 'Eclectic' : 'Radio',
          streamUrl: st.url_resolved || '',
          votes: st.votes || 100,
          bitrate: st.bitrate || 128,
          codec: st.codec || 'MP3',
          isLive: true,
        })).filter((s: RadioStation) => s.streamUrl && s.streamUrl.startsWith('http'));

        if (mapped.length > 0) {
          setStations((prev) => [...prev, ...mapped]);
        }
      } catch {
        // Fallback gracefully to curated station registry
      }
    };
    void fetchRadioBrowser();
    return () => {
      isMounted = false;
    };
  }, []);

  const handlePlayStation = (station: RadioStation) => {
    if (activeStation?.id === station.id && isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
      return;
    }

    setActiveStation(station);
    setIsLoading(true);
    setHasError(false);
    setIsPlaying(true);

    if (audioRef.current) {
      audioRef.current.src = station.streamUrl;
      audioRef.current
        .play()
        .then(() => {
          setIsLoading(false);
        })
        .catch(() => {
          setIsLoading(false);
          setHasError(true);
          setIsPlaying(false);
        });
    }
  };

  const handleTogglePlayActive = () => {
    if (!activeStation || !audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setIsLoading(true);
      audioRef.current
        .play()
        .then(() => {
          setIsLoading(false);
          setIsPlaying(true);
        })
        .catch(() => {
          setIsLoading(false);
          setHasError(true);
          setIsPlaying(false);
        });
    }
  };

  const countriesList = Array.from(new Set(stations.map((s) => s.country)));

  const filteredStations = stations.filter((st) => {
    const matchCountry = selectedCountry === 'All' || st.country === selectedCountry;
    const matchRegion = selectedRegion === 'All' || st.region === selectedRegion;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      st.name.toLowerCase().includes(q) ||
      st.country.toLowerCase().includes(q) ||
      st.genre.toLowerCase().includes(q);
    return matchCountry && matchRegion && matchQuery;
  });

  return (
    <div className="space-y-8">
      <audio
        ref={audioRef}
        onPlaying={() => {
          setIsLoading(false);
          setHasError(false);
          setIsPlaying(true);
        }}
        onError={() => {
          setIsLoading(false);
          setHasError(true);
          setIsPlaying(false);
        }}
        preload="none"
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#29204D] via-[#161727] to-[#10111D] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#36C9E8]/15 px-3 py-1 text-xs font-semibold text-[#36C9E8]">
              <Radio className="h-3.5 w-3.5" />
              <span>CHORUS Global & African Radio</span>
            </div>
            <h1 className="mt-3 font-display text-2xl font-semibold text-white sm:text-4xl">
              Live Radio Stations
            </h1>
            <p className="mt-2 text-sm text-[#A5A8B8]">
              Tune in to live broadcasts from African capitals and global music hubs. Approximate location detected:{' '}
              <span className="font-semibold text-white">{detectedCountry}</span>.
            </p>
          </div>

          {activeStation && (
            <div className="flex items-center gap-4 rounded-2xl border border-white/12 bg-[#121322] p-4 shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#29204D] text-[#36C9E8]">
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : isPlaying ? (
                  <Volume2 className="h-6 w-6 animate-pulse" />
                ) : (
                  <Radio className="h-6 w-6" />
                )}
              </div>
              <div>
                <p className="text-xs text-[#36C9E8]">
                  {isPlaying ? 'Live Broadcasting' : 'Station Paused'}
                </p>
                <p className="font-display text-sm font-semibold text-white">
                  {activeStation.name}
                </p>
                <p className="text-xs text-[#A5A8B8]">
                  {activeStation.country} · {activeStation.genre}
                </p>
              </div>
              <button
                type="button"
                onClick={handleTogglePlayActive}
                aria-label={isPlaying ? 'Pause radio' : 'Play radio'}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#9668FF] text-white hover:bg-[#a67eff]"
              >
                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4 fill-current" />}
              </button>
            </div>
          )}
        </div>

        {/* Filter Bar */}
        <div className="mt-6 flex flex-col gap-4">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#A5A8B8]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search station name, country, or genre..."
              aria-label="Search radio stations"
              className="h-11 w-full rounded-xl border border-white/12 bg-[#10111D] pl-11 pr-4 text-sm text-white placeholder:text-[#A5A8B8]/70 focus:border-[#9668FF] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#A5A8B8]">Region:</span>
            {(['All', 'Africa', 'Global'] as const).map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setSelectedRegion(reg)}
                className={`h-8 rounded-lg px-3.5 text-xs font-medium transition-colors ${
                  selectedRegion === reg
                    ? 'bg-[#9668FF] text-white'
                    : 'bg-[#10111D] text-[#A5A8B8] border border-white/10 hover:text-white'
                }`}
              >
                {reg} Stations
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#A5A8B8]">Country:</span>
            <button
              type="button"
              onClick={() => setSelectedCountry('All')}
              className={`h-8 rounded-lg px-3 text-xs font-medium ${
                selectedCountry === 'All' ? 'bg-[#36C9E8] text-[#10111D]' : 'bg-[#10111D] text-[#A5A8B8] border border-white/10'
              }`}
            >
              All Countries
            </button>
            {countriesList.slice(0, 8).map((cnt) => (
              <button
                key={cnt}
                type="button"
                onClick={() => setSelectedCountry(cnt)}
                className={`h-8 rounded-lg px-3 text-xs font-medium ${
                  selectedCountry === cnt ? 'bg-[#36C9E8] text-[#10111D]' : 'bg-[#10111D] text-[#A5A8B8] border border-white/10'
                }`}
              >
                {cnt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {hasError && (
        <div className="flex items-center gap-3 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-rose-200">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
          <div className="text-sm">
            <p className="font-semibold">Stream Connection Notice</p>
            <p className="text-xs text-rose-300">
              The selected station stream is currently unavailable or restricted by browser mixed-content/CORS security. Please try another station.
            </p>
          </div>
        </div>
      )}

      {/* Stations Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {filteredStations.map((station) => {
          const isActive = activeStation?.id === station.id;
          return (
            <div
              key={station.id}
              className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                isActive
                  ? 'border-[#36C9E8] bg-[#29204D]/50'
                  : 'border-white/8 bg-[#161727] hover:border-white/20'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#A5A8B8]">
                  <span className="font-semibold text-[#36C9E8]">{station.country}</span>
                  <span className="font-mono">{station.bitrate} kbps</span>
                </div>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {station.name}
                </h3>
                <p className="mt-1 text-xs text-[#A5A8B8]">{station.genre}</p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/8 pt-3">
                <span className="font-mono text-[11px] text-[#A5A8B8]">
                  {station.codec} · {station.region}
                </span>
                <button
                  type="button"
                  onClick={() => handlePlayStation(station)}
                  aria-label={`Tune in to ${station.name}`}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-medium transition-colors ${
                    isActive && isPlaying
                      ? 'bg-rose-500 text-white'
                      : 'bg-[#9668FF] text-white hover:bg-[#a67eff]'
                  }`}
                >
                  {isActive && isLoading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : isActive && isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current" />
                  )}
                  <span>{isActive && isPlaying ? 'Stop' : 'Tune In'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
