import { Circuit, WeatherData } from '@/types/f1';
import { MapPin, Wind, Droplets, Thermometer, Cloud } from 'lucide-react';

interface CircuitInfoCardProps {
  circuit: Circuit;
  weather?: WeatherData;
}

export function CircuitInfoCard({ circuit, weather }: CircuitInfoCardProps) {
  return (
    <div className="f1-card overflow-hidden">
      <div className="px-4 py-3 border-b border-[var(--w-border)] bg-[var(--w-bg)]/50 flex items-center gap-2">
        <MapPin size={14} className="text-[var(--w-red)]" aria-hidden="true" />
        <h2 className="section-header mb-0">CIRCUIT</h2>
      </div>

      <div className="p-4 space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="text-xl">{circuit.flagEmoji}</span>
          <div>
            <h3 className="font-bold text-sm text-[var(--w-text)]">{circuit.name}</h3>
            <p className="text-xs text-[var(--w-text-secondary)]">
              {circuit.city}, {circuit.country}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <CircuitStat label="Track Length" value={`${circuit.trackLength} km`} />
          <CircuitStat label="Race Distance" value={`${circuit.raceDistance} km`} />
          <CircuitStat label="Total Laps" value={circuit.laps.toString()} />
          <CircuitStat
            label="Lap Record"
            value={circuit.lapRecord}
            sub={`${circuit.lapRecordHolder} (${circuit.lapRecordYear})`}
          />
        </div>

        {weather?.available ? (
          <div>
            <div className="section-header mb-2">WEATHER</div>
            <div className="grid grid-cols-2 gap-2.5">
              <WeatherStat icon={<Thermometer size={12} />} label="Air Temp" value={`${weather.airTemp}°C`} />
              <WeatherStat icon={<Thermometer size={12} className="text-orange-600" />} label="Track Temp" value={`${weather.trackTemp}°C`} />
              <WeatherStat icon={<Wind size={12} />} label="Wind" value={`${weather.windSpeed} km/h ${weather.windDirection ?? 'NE'}`} />
              <WeatherStat icon={<Droplets size={12} />} label="Humidity" value={`${weather.humidity}%`} />
              <WeatherStat icon={<Cloud size={12} />} label="Condition" value={weather.condition ?? 'Clear'} />
              <WeatherStat icon={<Droplets size={12} className="text-blue-600" />} label="Rain chance" value={`${weather.rainProbability ?? 0}%`} />
            </div>
          </div>
        ) : (
          <div className="text-xs text-[var(--w-text-muted)] text-center py-2 border border-[var(--w-border)] rounded">
            Weather data unavailable
          </div>
        )}
      </div>
    </div>
  );
}

function CircuitStat({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="bg-[var(--w-bg)] border border-[var(--w-border)] rounded-lg p-2.5">
      <div className="text-[10px] font-mono uppercase text-[var(--w-text-muted)] mb-0.5">{label}</div>
      <div className="text-sm font-bold font-mono text-[var(--w-text)]">{value}</div>
      {sub && <div className="text-[10px] text-[var(--w-text-secondary)] mt-0.5 truncate">{sub}</div>}
    </div>
  );
}

function WeatherStat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[var(--w-text-muted)] shrink-0">{icon}</span>
      <div>
        <div className="text-[10px] text-[var(--w-text-muted)]">{label}</div>
        <div className="text-xs font-semibold text-[var(--w-text)]">{value}</div>
      </div>
    </div>
  );
}
