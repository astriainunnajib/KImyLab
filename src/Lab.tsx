import { useEffect, useId, useState, type CSSProperties } from "react";
import {
  categories,
  experiments,
  matchExperiment,
  reagents,
  readings,
  type Experiment,
} from "./chemistry";
import Flask from "./Flask";
import Icon, { type IconName } from "./Icon";

export type LabPage = "beranda" | "modul" | "reagen" | "alat" | "partikel" | "riwayat" | "keamanan";
type Record = {
  title: string;
  equation: string;
  ph: number;
  temperature: number;
  volume: number;
  molarity: number;
  observation: string;
  phTrace: number[];
};
type Run = { experiment: Experiment; volume: number; molarity: number };

export function useLab() {
  const [selected, setSelected] = useState<string[]>(experiments[0].reagents);
  const [volume, setVolume] = useState(50);
  const [molarity, setMolarity] = useState(0.1);
  const [mode, setMode] = useState("Simulasi Standar");
  const [category, setCategory] = useState(categories[0]);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<Run | null>(null);
  const [history, setHistory] = useState<Record[]>([]);
  const [notice, setNotice] = useState("");
  const experiment = matchExperiment(selected);
  const running = Boolean(active) && progress < 1;
  const visibleResults = mode !== "Mode Ujian" || progress === 1;
  const { ph, temperature } = readings(experiment, progress, volume, molarity);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    let start: number;
    const tick = (now: number) => {
      start ??= now;
      const value = Math.min(1, (now - start) / 2350);
      setProgress(value);
      if (value < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        const { experiment, volume, molarity } = active;
        setHistory((previous) => [
          {
            title: experiment.title,
            equation: experiment.equation,
            volume,
            molarity,
            observation: experiment.observation,
            phTrace: Array.from(
              { length: 13 },
              (_, index) => readings(experiment, index / 12, volume, molarity).ph,
            ),
            ...readings(experiment, 1, volume, molarity),
          },
          ...previous,
        ]);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  function clearResult() {
    setActive(null);
    setProgress(0);
    setNotice("");
  }

  function load(preset: Experiment) {
    clearResult();
    setSelected(preset.reagents);
    setCategory(categories[0]);
    setVolume(50);
    setMolarity(0.1);
  }

  function toggle(id: string) {
    clearResult();
    setSelected((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    );
  }

  function reset() {
    clearResult();
    setSelected([]);
    setCategory(categories[0]);
    setVolume(50);
    setMolarity(0.1);
  }

  function run() {
    if (!experiment) {
      setNotice(
        "Kombinasi ini belum dimodelkan. Pilih salah satu percobaan dari Modul Lab, atau sesuaikan reagen.",
      );
      return;
    }
    setNotice("");
    setProgress(0);
    setActive({ experiment, volume, molarity });
  }

  function changeMode(next: string) {
    setMode(next);
    if (next === "Bebas") reset();
  }

  return {
    selected,
    volume,
    molarity,
    mode,
    changeMode,
    category,
    setCategory,
    experiment,
    visibleResults,
    progress,
    running,
    ph,
    temperature,
    notice,
    history,
    load,
    toggle,
    reset,
    run,
    changeVolume: (value: number) => {
      clearResult();
      setVolume(value);
    },
    changeMolarity: (value: number) => {
      clearResult();
      setMolarity(value);
    },
  };
}

type Model = ReturnType<typeof useLab>;

function Chart({ model }: { model: Model }) {
  const id = useId();
  const points = Array.from({ length: 19 }, (_, index) => {
    const position = index / 18;
    const end = readings(
      model.experiment,
      model.progress * position,
      model.volume,
      model.molarity,
    ).temperature;
    const baseline = [-1, 2, -1, 3, 0, 2][index % 6];
    return `${position * 164},${(63 - (end - 25) * 1.52 + baseline).toFixed(2)}`;
  }).join(" ");
  return (
    <svg
      className="temperature-chart"
      viewBox="0 0 164 81"
      aria-label="Grafik perubahan suhu"
      role="img"
    >
      <defs>
        <linearGradient id={id} x2="0" y2="1">
          <stop stopColor="var(--chart-accent, #49e4fa)" stopOpacity=".36" />
          <stop offset="1" stopColor="var(--chart-accent, #49e4fa)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 14h164M0 32h164M0 50h164M0 68h164M0 14v54m41-54v54m41-54v54m41-54v54m41-54v54"
        stroke="var(--chart-grid, #28465a)"
        opacity=".48"
        strokeDasharray="2 3"
      />
      {model.visibleResults && (
        <>
          <polygon points={`0,78 ${points} 164,78`} fill={`url(#${id})`} />
          <polyline
            points={points}
            fill="none"
            stroke="var(--chart-accent, #49e4fa)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

export function Telemetry({ model }: { model: Model }) {
  return (
    <aside className="back-panel telemetry">
      <div className="back-heading">
        <span className="back-icon">
          <Icon name="activity" size={15} />
        </span>
        <div>
          <strong>Sensor Reaksi Live</strong>
          <small>Pemantauan langsung</small>
        </div>
      </div>
      <div className="back-rule" />
      <span className="back-label">TINGKAT pH</span>
      <div className="ph-number">
        <small>pH</small> {model.visibleResults ? model.ph.toFixed(1) : "—"}
      </div>
      <div className="ph-track">
        {model.visibleResults && <i style={{ left: `${(model.ph / 14) * 100}%` }} />}
      </div>
      <div className="ph-labels">
        <span>Asam</span>
        <span>Netral</span>
        <span>Basa</span>
      </div>
      <div className="back-rule" />
      <div className="chart-heading">
        <strong>Grafik Suhu (°C)</strong>
        <span>{model.visibleResults ? `${model.temperature.toFixed(1)}°` : "—"}</span>
      </div>
      <Chart model={model} />
      <div className="chart-time">
        <span>0 dtk</span>
        <span>{model.progress > 0 ? `${(model.progress * 2.35).toFixed(1)} dtk` : "Siaga"}</span>
      </div>
      <div className="sensor-foot">
        <i className="status-dot" /> Sensor terhubung
      </div>
    </aside>
  );
}

const stages = ["Reagen dipilih", "Parameter diatur", "Reaksi berlangsung", "Hasil dicatat"];

export function SafetyPanel({ model }: { model: Model }) {
  const completed = model.progress === 1 ? 4 : model.progress > 0 ? 3 : model.experiment ? 2 : 0;
  return (
    <aside className="back-panel safety">
      <div className="back-heading">
        <span className="back-icon safety-icon">
          <Icon name="shield" size={15} />
        </span>
        <div>
          <strong>Kontrol Reaksi</strong>
          <small>Keamanan & persamaan</small>
        </div>
      </div>
      <div className="safe-badge">
        <i className="status-dot" /> Aman Terkendali
      </div>
      <div className="back-rule" />
      <span className="back-label">PERSAMAAN SETARA</span>
      <p className="equation">
        {model.visibleResults && model.experiment ? model.experiment.equation : "—"}
      </p>
      <div className="back-rule" />
      <div className="chart-heading">
        <strong>Catatan Reaksi</strong>
        <span>{completed} / 4</span>
      </div>
      <ol className="stage-log">
        {stages.map((stage, index) => (
          <li key={stage}>
            <span className={index < completed ? "done" : ""}>
              {index < completed ? <Icon name="check" size={10} /> : index + 1}
            </span>
            {stage}
          </li>
        ))}
      </ol>
      <button className="reset-button" onClick={model.reset}>
        <Icon name="rotate" size={13} /> Atur Ulang Labu
      </button>
    </aside>
  );
}

const sideLinks: { page: LabPage; label: string; icon: IconName }[] = [
  { page: "beranda", label: "Beranda", icon: "home" },
  { page: "modul", label: "Eksperimen", icon: "flask" },
  { page: "reagen", label: "Rak Reagen", icon: "bottle" },
  { page: "alat", label: "Alat Lab", icon: "tool" },
  { page: "partikel", label: "Bola Partikel 3D", icon: "particles" },
  { page: "riwayat", label: "Riwayat", icon: "history" },
  { page: "keamanan", label: "Keamanan", icon: "shield" },
];

export default function Lab({
  model,
  openPage,
  expand,
  guestName,
}: {
  model: Model;
  openPage: (page: LabPage) => void;
  expand?: () => void;
  guestName: string;
}) {
  const { experiment, progress } = model;
  const summary = progress > 0 && experiment && model.visibleResults;
  return (
    <div className="lab-window">
      <header className="window-bar">
        <div className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className="window-address">
          <Icon name="shield" size={12} /> kimylab.id <span>/</span> lab-virtual
        </div>
        {expand ? (
          <button
            type="button"
            className="icon-button"
            aria-label="Buka lab layar penuh"
            title="Buka lab layar penuh"
            onClick={expand}
          >
            <Icon name="expand" size={15} />
          </button>
        ) : (
          <Icon name="flask" size={16} />
        )}
      </header>
      <div className="workbench">
        <aside className="lab-sidebar">
          <div className="lab-logo">
            <img src="/kimylab-mascot.webp" alt="" />
            <strong>KimyLab</strong>
          </div>
          <span className="lab-caption">RUANG KERJA</span>
          <nav aria-label="Ruang kerja lab">
            {sideLinks.map(({ page, label, icon }) => (
              <button
                key={page}
                className={page === "modul" ? "active" : ""}
                onClick={() => openPage(page)}
              >
                <Icon name={icon} size={15} />
                {label}
              </button>
            ))}
          </nav>
          <div className="lab-sidebar-bottom">
            <button className="new-experiment" onClick={() => openPage("modul")}>
              <Icon name="plus" size={14} /> Eksperimen Baru
            </button>
            <div className="student">
              <span>{guestName.slice(0, 1).toUpperCase()}</span>
              <div>
                <strong>{guestName}</strong>
                <small>SMA Kelas XI</small>
              </div>
            </div>
          </div>
        </aside>
        <section className="lab-work">
          <div className="work-title">
            <div>
              <span className="lab-caption">
                <Icon name="flask" size={12} /> LAB VIRTUAL
              </span>
              <h2>Ruang Eksperimen</h2>
            </div>
            <div className="online">
              <i className="status-dot" /> Daring
            </div>
          </div>
          <div className="lab-tabs" aria-label="Filter reagen">
            {categories.map((category) => (
              <button
                key={category}
                aria-pressed={model.category === category}
                onClick={() => model.setCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="lab-tools">
            <div className="reagents">
              <div className="tool-heading">
                <strong>Rak Reagen</strong>
                <span>{model.selected.length} dipilih</span>
              </div>
              <div className="reagent-grid">
                {reagents
                  .filter(
                    (item) => model.category === "Semua" || item.tags.includes(model.category),
                  )
                  .map((item) => (
                    <button
                      key={item.id}
                      aria-pressed={model.selected.includes(item.id)}
                      disabled={model.running}
                      className="reagent"
                      style={{ "--reagent": item.color } as CSSProperties}
                      onClick={() => model.toggle(item.id)}
                    >
                      <span className="reagent-icon">
                        <Icon name={item.id === "mg" ? "bolt" : "bottle"} size={15} />
                      </span>
                      <span className="reagent-info">
                        <strong>{item.formula}</strong>
                        <small>{item.name}</small>
                      </span>
                    </button>
                  ))}
              </div>
              <div className="parameters">
                <label>
                  <span>
                    Volume <output>{model.volume} mL</output>
                  </span>
                  <input
                    aria-label="Volume dalam mililiter"
                    type="range"
                    min="10"
                    max="100"
                    step="5"
                    value={model.volume}
                    disabled={model.running}
                    onChange={(event) => model.changeVolume(+event.target.value)}
                  />
                </label>
                <label>
                  <span>
                    Molaritas <output>{model.molarity.toFixed(2)} M</output>
                  </span>
                  <input
                    aria-label="Molaritas"
                    type="range"
                    min=".05"
                    max=".5"
                    step=".05"
                    value={model.molarity}
                    disabled={model.running}
                    onChange={(event) => model.changeMolarity(+event.target.value)}
                  />
                </label>
              </div>
            </div>
            <div className="flask-stage">
              <div className="flask-caption">
                <span>
                  <i className="status-dot" /> LABU ERLENMEYER
                </span>
                <span>01</span>
              </div>
              <Flask
                experiment={experiment}
                progress={progress}
                volume={model.volume}
                filled={model.selected.length > 0}
              />
              <div className="flask-data">
                <span>
                  pH <b>{model.visibleResults ? model.ph.toFixed(1) : "—"}</b>
                </span>
                <span>
                  <Icon name="temp" size={12} />{" "}
                  <b>{model.visibleResults ? `${model.temperature.toFixed(1)} °C` : "—"}</b>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="lab-summary">
          <span className="lab-caption">
            <Icon name="sliders" size={13} /> KONFIGURASI
          </span>
          <div className="config-card">
            <small>Eksperimen aktif</small>
            <strong>{experiment?.title ?? "Campuran bebas"}</strong>
            <code>reaksi/{experiment?.slug ?? "percobaan-baru"}</code>
          </div>
          <label className="mode-label">
            Mode eksperimen
            <select
              value={model.mode}
              onChange={(event) => model.changeMode(event.target.value)}
              disabled={model.running}
            >
              <option>Simulasi Standar</option>
              <option>Mode Ujian</option>
              <option>Bebas</option>
            </select>
          </label>
          <button className="run-button" onClick={model.run} disabled={model.running}>
            <Icon name="play" size={14} />
            {model.running ? "Reaksi berjalan…" : "Jalankan Reaksi"}
          </button>
          {model.notice && (
            <p className="lab-notice" role="alert">
              {model.notice}
            </p>
          )}
          <div className="reaction-summary">
            <span className="lab-caption">RINGKASAN REAKSI</span>
            <dl aria-live={model.running ? "off" : "polite"}>
              <div>
                <dt>Jenis reaksi</dt>
                <dd>{summary ? experiment.type : "—"}</dd>
              </div>
              <div>
                <dt>Hasil pengamatan</dt>
                <dd>{summary ? experiment.observation : "Menunggu reaksi"}</dd>
              </div>
            </dl>
            <p>
              <Icon name="shield" size={14} />
              {summary ? experiment.safety : "Aman dalam simulasi."}
            </p>
          </div>
          <button className="inline-reset" onClick={model.reset}>
            <Icon name="rotate" size={12} /> Atur ulang labu
          </button>
        </section>
      </div>
    </div>
  );
}
