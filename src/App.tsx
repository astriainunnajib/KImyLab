import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import Icon, { type IconName } from "./Icon";
import Lab, { SafetyPanel, Telemetry, useLab, type LabPage } from "./Lab";
import { experiments, reagents, type Experiment } from "./chemistry";
import { ConceptGuide, PeriodicTable } from "./Learning";

type Page =
  | LabPage
  | "tabel"
  | "sekolah"
  | "masuk"
  | "fitur"
  | "konsep"
  | "laporan"
  | "persamaan"
  | "sensor";

const topics: { label: string; icon: IconName; page: Page; experiment?: number }[] = [
  { label: "Asam & Basa", icon: "flask", page: "modul", experiment: 0 },
  { label: "Titrasi", icon: "tubes", page: "modul", experiment: 0 },
  { label: "Stoikiometri", icon: "atom", page: "persamaan" },
  { label: "Termokimia", icon: "temp", page: "modul", experiment: 2 },
  { label: "Redoks", icon: "bolt", page: "modul", experiment: 2 },
  { label: "Tabel Periodik", icon: "grid", page: "tabel" },
];

type Feature = { title: string; description: string; icon: IconName; page: Page };

const particleUrl = `${import.meta.env.BASE_URL}bola-partikel.html`;
const particleFeature: Feature = {
  title: "Bola Partikel 3D",
  description:
    "Kendalikan 3.000 partikel dengan gerakan tangan, dari putaran hingga ledakan cahaya.",
  icon: "particles",
  page: "partikel",
};

const rows: { title: string; description: string; features: Feature[] }[] = [
  {
    title: "Eksplorasi Laboratorium",
    description: "Alat gelas, rak reagen, dan simulasi visual dalam satu ruang kerja.",
    features: [
      {
        title: "Simulasi Reaksi Real-Time",
        description:
          "Saksikan perubahan warna, endapan, gas, dan gelembung saat reaksi berlangsung.",
        icon: "flask",
        page: "modul",
      },
      {
        title: "Rak Alat & Reagen Lengkap",
        description: "Kenali buret, labu Erlenmeyer, gelas kimia, dan berbagai larutan siap pakai.",
        icon: "tubes",
        page: "alat",
      },
      {
        title: "Tabel Periodik Interaktif",
        description: "Telusuri massa atom, konfigurasi elektron, dan sifat reaktif unsur.",
        icon: "grid",
        page: "tabel",
      },
    ],
  },
  {
    title: "Otomatisasi & Belajar",
    description: "Percepat pemahaman konsep kimia dengan alat bantu pintar.",
    features: [
      {
        title: "Penyetaraan Persamaan Otomatis",
        description: "Lihat persamaan yang sudah setara dan pahami rasio stoikiometrinya.",
        icon: "atom",
        page: "persamaan",
      },
      {
        title: "Laporan Praktikum Instan",
        description: "Simpan hasil pengamatan, nilai pH, dan suhu akhir ke PDF.",
        icon: "file",
        page: "laporan",
      },
      {
        title: "Asisten AI KimyLab",
        description:
          "Pelajari mekanisme reaksi lewat panduan konsep. Asisten AI masih direncanakan.",
        icon: "sparkles",
        page: "konsep",
      },
    ],
  },
  {
    title: "Pantau & Tetap Aman",
    description: "Lingkungan belajar bebas risiko untuk siswa, guru, dan sekolah.",
    features: [
      {
        title: "Sistem Keamanan Zero-Risk",
        description: "Kenali risiko bahan korosif dan gas mudah terbakar tanpa paparan nyata.",
        icon: "shield",
        page: "keamanan",
      },
      {
        title: "Sensor pH & Termodinamika",
        description: "Amati perubahan pH dan suhu secara langsung sepanjang percobaan.",
        icon: "activity",
        page: "sensor",
      },
      {
        title: "Ruang Kelas & Penilaian",
        description: "Gunakan modul dan Mode Ujian sebagai bahan diskusi dan penilaian di kelas.",
        icon: "users",
        page: "sekolah",
      },
    ],
  },
  {
    title: "Studio Gestur",
    description: "Eksplorasi gerak, skala, dan warna dalam ruang visual tiga dimensi.",
    features: [particleFeature],
  },
];

const footerColumns: { title: string; links: { label: string; page: Page }[] }[] = [
  {
    title: "Produk",
    links: [
      { label: "Lab Virtual", page: "beranda" },
      { label: "Modul Lab", page: "modul" },
      { label: "Fitur KimyLab", page: "fitur" },
    ],
  },
  {
    title: "Kurikulum",
    links: [
      { label: "Tabel Periodik", page: "tabel" },
      { label: "Persamaan Reaksi", page: "persamaan" },
      { label: "Untuk Sekolah", page: "sekolah" },
    ],
  },
  {
    title: "Sumber Belajar",
    links: [
      { label: "Panduan Praktikum", page: "beranda" },
      { label: "Panduan Konsep", page: "konsep" },
      { label: "Keamanan Lab", page: "keamanan" },
    ],
  },
  {
    title: "Komunitas",
    links: [
      { label: "Ruang Siswa", page: "masuk" },
      { label: "Ruang Guru", page: "sekolah" },
    ],
  },
];

const pageTitles: Record<Page, string> = {
  beranda: "Panduan Praktikum",
  partikel: "Studio Gestur KimyLab",
  modul: "Pilih Modul Lab",
  reagen: "Rak Reagen",
  alat: "Alat Laboratorium",
  riwayat: "Riwayat Praktikum",
  keamanan: "Keamanan Lab",
  tabel: "Tabel Periodik",
  sekolah: "KimyLab untuk Sekolah",
  masuk: "Masuk ke Ruang Praktikum",
  fitur: "Katalog Fitur KimyLab",
  konsep: "Panduan Konsep",
  laporan: "Laporan Praktikum",
  persamaan: "Persamaan Reaksi Setara",
  sensor: "Sensor pH & Suhu",
};

function Brand() {
  return (
    <a className="brand" href="#beranda" aria-label="KimyLab, beranda">
      <img
        src="/assets/aistudio/KimiLab_mascot_acf1ec3c.webp"
        className="brand-mascot"
        alt=""
        width="36"
        height="44"
      />
      <img
        src="/assets/aistudio/KimyLab_font_74905554.webp"
        className="brand-wordmark"
        alt=""
        width="108"
        height="30"
      />
    </a>
  );
}

type Theme = "light" | "dark";
const themeKey = "kimylab-theme";

function getInitialTheme(): Theme {
  try {
    const saved = sessionStorage.getItem(themeKey);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // The theme still works when the browser blocks storage.
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function Modal({
  title,
  close,
  full = false,
  children,
}: {
  title: string;
  close: () => void;
  full?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  function dismiss() {
    ref.current?.close();
    close();
  }

  return (
    <dialog
      ref={ref}
      className={full ? "dialog lab-dialog" : "dialog info-dialog"}
      aria-label={title}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div className="dialog-inner">
        <header className="dialog-header">
          <div>
            <span className="eyebrow">
              <Icon name={full ? "flask" : "book"} size={16} /> KIMYLAB{" "}
              {full ? "/ SIMULASI" : "/ PUSAT BELAJAR"}
            </span>
            <h2>{title}</h2>
          </div>
          <button
            autoFocus
            className="dialog-close icon-button"
            aria-label="Tutup tampilan"
            onClick={dismiss}
          >
            <Icon name="close" size={22} />
          </button>
        </header>
        {children}
      </div>
    </dialog>
  );
}

export default function App() {
  const model = useLab();
  const [theme, setTheme] = useState(getInitialTheme);
  const [full, setFull] = useState(false);
  const [page, setPage] = useState<Page | null>(null);
  const [highlight, setHighlight] = useState<number>();
  const [simMenu, setSimMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [guestName, setGuestName] = useState("Raka Pratama");

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "light" ? "#ffffff" : "#06080e");
  }, [theme]);

  const themeLabel = theme === "dark" ? "Aktifkan tema terang" : "Aktifkan tema gelap";

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    try {
      sessionStorage.setItem(themeKey, next);
    } catch {
      // Storage is optional; the setting still applies to this page.
    }
  }

  function openPage(next: Page, featured?: number) {
    setPage(next);
    setHighlight(featured);
    setSimMenu(false);
    setMobile(false);
  }

  function startLab(preset?: Experiment) {
    if (preset) model.load(preset);
    setPage(null);
    setSimMenu(false);
    setMobile(false);
    setFull(true);
  }

  function enterGuest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = new FormData(event.currentTarget).get("nama")?.toString().trim();
    if (value) {
      setGuestName(value);
      startLab();
    }
  }

  const lab = (isFull: boolean) => (
    <Lab
      model={model}
      openPage={openPage}
      expand={isFull ? undefined : () => startLab()}
      guestName={guestName}
    />
  );
  const navigation = (
    <>
      <div
        className="nav-popover"
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setSimMenu(false);
            event.currentTarget.querySelector("button")?.focus();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setSimMenu(false);
        }}
      >
        <button
          className="nav-link nav-sim"
          aria-expanded={simMenu}
          aria-controls="menu-simulasi"
          onClick={() => setSimMenu(!simMenu)}
        >
          Simulasi <Icon name="down" size={13} />
        </button>
        {simMenu && (
          <div className="sim-menu" id="menu-simulasi">
            {experiments.map((item) => (
              <button key={item.id} onClick={() => startLab(item)}>
                <Icon name="flask" size={16} /> {item.title}
              </button>
            ))}
          </div>
        )}
      </div>
      <button className="nav-link" onClick={() => openPage("modul")}>
        Modul Lab
      </button>
      <button className="nav-link" onClick={() => openPage("tabel")}>
        Tabel Periodik
      </button>
      <button className="nav-link" onClick={() => openPage("beranda")}>
        Panduan
      </button>
      <button className="nav-link" onClick={() => openPage("sekolah")}>
        Untuk Sekolah
      </button>
    </>
  );

  function pageContent(current: Page) {
    switch (current) {
      case "modul":
        return (
          <>
            <p>
              Pilih salah satu dari tiga percobaan. Reagen dan parameter awal akan disiapkan
              untukmu.
            </p>
            <div className="module-list">
              {experiments.map((item, index) => (
                <button
                  key={item.id}
                  className={highlight === index ? "highlight" : ""}
                  onClick={() => startLab(item)}
                >
                  <span className="module-number">0{index + 1}</span>
                  <span>
                    <small>{item.category}</small>
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </span>
                  <Icon name="arrow" />
                </button>
              ))}
            </div>
          </>
        );
      case "tabel":
        return <PeriodicTable />;
      case "masuk":
        return (
          <>
            <p>
              Coba lab sebagai tamu tanpa akun. Nama dan riwayat praktikum hanya tersedia selama
              halaman ini terbuka.
            </p>
            <form className="guest-form" onSubmit={enterGuest}>
              <label htmlFor="guest-name">Nama panggilan</label>
              <input
                id="guest-name"
                name="nama"
                placeholder="Contoh: Raka"
                required
                maxLength={28}
                pattern={String.raw`.*\S.*`}
              />
              <button className="button button-primary" type="submit">
                Masuk sebagai tamu <Icon name="arrow" size={17} />
              </button>
            </form>
          </>
        );
      case "reagen":
        return (
          <>
            <p>Pilih reagen di ruang kerja atau muat satu set reagen dari Modul Lab.</p>
            <ul className="reference-list">
              {reagents.map((item) => (
                <li key={item.id}>
                  <code
                    className="reference-reagent"
                    style={{ "--reagent": item.color } as CSSProperties}
                  >
                    {item.formula}
                  </code>
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </>
        );
      case "alat":
        return (
          <>
            <p>Kenali fungsi alat-alat yang biasa digunakan dalam praktikum kimia.</p>
            <dl className="reference-list">
              <div>
                <dt>Labu Erlenmeyer</dt>
                <dd>Wadah simulasi untuk mencampur dan mengamati larutan.</dd>
              </div>
              <div>
                <dt>Buret</dt>
                <dd>Menambahkan larutan secara terukur pada proses titrasi.</dd>
              </div>
              <div>
                <dt>Gelas kimia</dt>
                <dd>Menampung, mencampur, dan memperkirakan volume cairan.</dd>
              </div>
              <div>
                <dt>Sensor pH dan suhu</dt>
                <dd>Menunjukkan perubahan keasaman dan suhu selama simulasi.</dd>
              </div>
            </dl>
            <button className="button button-primary" onClick={() => startLab()}>
              Lihat ruang kerja <Icon name="arrow" size={17} />
            </button>
          </>
        );
      case "riwayat":
      case "laporan":
        return (
          <>
            <p>
              Hasil di bawah ini berasal dari sesi saat ini. Gunakan dialog cetak untuk menyimpannya
              sebagai PDF.
            </p>
            {model.history.length ? (
              <>
                <div className="history-list">
                  {model.history.map((record, index) => (
                    <article key={index}>
                      <strong>{record.title}</strong>
                      <code>{record.equation}</code>
                      <small>
                        {record.volume} mL · {record.molarity.toFixed(2)} M · pH{" "}
                        {record.ph.toFixed(1)} · {record.temperature.toFixed(1)} °C
                      </small>
                      <p>Pengamatan: {record.observation}.</p>
                      <figure className="report-chart">
                        <figcaption>Perubahan pH selama simulasi</figcaption>
                        <svg
                          viewBox="0 0 260 52"
                          role="img"
                          aria-label={`pH awal ${record.phTrace[0].toFixed(1)}, pH akhir ${record.ph.toFixed(1)}`}
                        >
                          <path
                            d="M20 5v42h234M20 26h234M20 5h234"
                            fill="none"
                            stroke="currentColor"
                            opacity=".34"
                          />
                          <g fill="currentColor" fontSize="8">
                            <text x="2" y="8">
                              14
                            </text>
                            <text x="8" y="29">
                              7
                            </text>
                            <text x="8" y="50">
                              0
                            </text>
                          </g>
                          <polyline
                            points={record.phTrace
                              .map((ph, i) => `${20 + i * 19.5},${47 - ph * 3}`)
                              .join(" ")}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.65"
                          />
                        </svg>
                      </figure>
                    </article>
                  ))}
                </div>
                <button className="button button-primary no-print" onClick={() => window.print()}>
                  <Icon name="file" size={17} /> Cetak atau simpan PDF
                </button>
              </>
            ) : (
              <p className="empty-state">
                Belum ada percobaan selesai. Jalankan reaksi terlebih dahulu untuk membuat laporan.
              </p>
            )}
          </>
        );
      case "keamanan":
        return (
          <>
            <p>
              Di KimyLab, tidak ada bahan kimia, panas, atau gas sungguhan. Gunakan catatan
              peringatan untuk mengenali risiko di lab fisik.
            </p>
            <ul className="reference-list">
              <li>
                <Icon name="shield" /> Asam dan basa kuat dapat bersifat korosif.
              </li>
              <li>
                <Icon name="shield" /> Hidrogen mudah terbakar.
              </li>
              <li>
                <Icon name="shield" /> Limbah perak perlu penanganan khusus.
              </li>
            </ul>
            <p>
              Simulasi ini bukan petunjuk praktikum fisik. Selalu ikuti arahan guru dan prosedur
              keselamatan sekolah.
            </p>
          </>
        );
      case "sekolah":
        return (
          <>
            <p>
              Gunakan lab virtual untuk memperkenalkan reaksi sebelum praktikum, atau untuk
              membandingkan hasil pengamatan di kelas.
            </p>
            <ol className="guide-steps">
              <li>Pilih modul sesuai topik pelajaran.</li>
              <li>
                Minta siswa membuat prediksi, lalu pilih Mode Ujian untuk menahan pembacaan sensor
                hingga reaksi selesai.
              </li>
              <li>Bandingkan hasil bersama dan simpan laporan sesi bila diperlukan.</li>
            </ol>
            <p>Akun kelas dan pemantauan progres antarperangkat belum tersedia di prototipe ini.</p>
            <button className="button button-primary" onClick={() => openPage("modul")}>
              Jelajahi Modul Lab <Icon name="arrow" size={17} />
            </button>
          </>
        );
      case "konsep":
        return (
          <>
            <p>
              Buka pertanyaan berikut untuk mempelajari konsep di balik setiap percobaan. Asisten AI
              belum terhubung.
            </p>
            <ConceptGuide />
          </>
        );
      case "persamaan":
        return (
          <>
            <p>
              Persamaan di bawah sudah setara. Koefisien di depan rumus menunjukkan rasio zat yang
              bereaksi atau terbentuk.
            </p>
            <ul className="reference-list">
              {experiments.map((item) => (
                <li key={item.id}>
                  <strong>{item.title}</strong>
                  <code>{item.equation}</code>
                </li>
              ))}
            </ul>
          </>
        );
      case "sensor":
        return (
          <>
            <p>
              Sensor menunjukkan nilai pH dan suhu yang dimodelkan selama percobaan. Grafik bukan
              data dari pengukuran fisik.
            </p>
            <div className="sensor-dialog">
              <Telemetry model={model} />
            </div>
            <button className="button button-primary" onClick={() => startLab()}>
              Coba perubahan langsung <Icon name="arrow" size={17} />
            </button>
          </>
        );
      case "fitur": {
        const available = [
          "Tiga preset eksperimen",
          "Mode standar",
          "Mode ujian",
          "Mode bebas",
          "Rak delapan reagen",
          "Filter reagen",
          "Pengaturan volume",
          "Pengaturan molaritas",
          "Animasi perubahan warna",
          "Animasi endapan",
          "Animasi gelembung",
          "Sensor pH",
          "Grafik suhu",
          "Persamaan setara",
          "Catatan tahap reaksi",
          "Peringatan keselamatan",
          "Riwayat sesi",
          "Laporan PDF via cetak",
          "Tabel periodik dasar",
          "Profil tamu",
          "Panduan konsep",
        ];
        return (
          <>
            <p>
              <strong>Tersedia di prototipe</strong>
            </p>
            <ul className="feature-checklist">
              {available.map((item) => (
                <li key={item}>
                  <Icon name="check" size={15} />
                  {item}
                </li>
              ))}
            </ul>
            <button className="button button-secondary" onClick={() => openPage("partikel")}>
              <Icon name="particles" /> {particleFeature.title} <Icon name="arrow" size={16} />
            </button>
            <p>
              <strong>Direncanakan</strong>
            </p>
            <ul className="feature-checklist">
              {["Asisten AI", "Akun kelas", "Dasbor penilaian guru"].map((item) => (
                <li key={item}>
                  <Icon name="info" size={15} />
                  {item}
                </li>
              ))}
            </ul>
          </>
        );
      }
      default:
        return (
          <>
            <p>
              Mulai dari modul yang sudah disiapkan atau pilih sendiri reagen di ruang eksperimen.
            </p>
            <ol className="guide-steps">
              <li>Pilih reagen, lalu atur volume dan molaritas.</li>
              <li>
                Tekan <strong>Jalankan Reaksi</strong> dan amati perubahan visual, pH, dan suhu.
              </li>
              <li>
                Baca ringkasan dan buka <strong>Riwayat</strong> untuk melihat hasil akhir.
              </li>
            </ol>
            <p>
              Nilai dan animasi adalah model pembelajaran sederhana, bukan hasil pengukuran nyata.
            </p>
            <button className="button button-primary" onClick={() => startLab()}>
              Buka Lab Virtual <Icon name="arrow" size={17} />
            </button>
          </>
        );
    }
  }

  return (
    <>
      <a className="skip-link" href="#konten">
        Lewati ke konten
      </a>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className={`main-nav${mobile ? " is-open" : ""}`} aria-label="Navigasi utama">
            {navigation}
            <button className="nav-link mobile-login" onClick={() => openPage("masuk")}>
              Masuk
            </button>
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle icon-button"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={toggleTheme}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} size={18} />
            </button>
            <button className="nav-link login" onClick={() => openPage("masuk")}>
              Masuk
            </button>
            <button className="button button-primary nav-cta" onClick={() => startLab()}>
              Mulai Lab <Icon name="diagonal" size={15} />
            </button>
            <button
              className="menu-toggle icon-button"
              aria-label={mobile ? "Tutup navigasi" : "Buka navigasi"}
              aria-expanded={mobile}
              onClick={() => {
                setMobile(!mobile);
                setSimMenu(false);
              }}
            >
              <Icon name={mobile ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
      </header>
      <main id="konten">
        <section className="hero" id="beranda" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-decoration" aria-hidden="true">
            <i className="orb orb-one" />
            <i className="orb orb-two" />
            <i className="orb orb-three" />
            <i className="orb orb-four" />
            <i className="orb orb-five" />
            <i className="orb orb-six" />
            <span className="hero-cross cross-one">+</span>
            <span className="hero-cross cross-two">+</span>
          </div>
          <div className="hero-content">
            <p className="announcement">
              <span>
                <strong>KimyLab</strong> Virtual Lab Kimia Interaktif
              </span>
            </p>
            <h1 id="hero-title">
              Seru Bereaksi,
              <br />
              <em>Aman Berkreasi bersama KimyLab.</em>
            </h1>
            <p className="hero-description">
              Eksplorasi eksperimen kimia interaktif langsung dari browser tanpa risiko tumpahan
              atau ledakan. Campurkan reagen, amati perubahan warna dan suhu secara real-time, serta
              pahami reaksi dengan cara yang menyenangkan.
            </p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => startLab()}>
                Mulai Praktikum Gratis <Icon name="arrow" size={18} />
              </button>
              <button className="button button-secondary" onClick={() => openPage("modul")}>
                <Icon name="book" size={17} /> Jelajahi Modul Kimia
              </button>
            </div>
            <div className="topic-strip">
              <div className="topic-label">
                <span />
                DIRANCANG UNTUK MATERI KIMIA FAVORITMU
                <span />
              </div>
              <div className="topics">
                {topics.map(({ label, icon, page, experiment }) => (
                  <button key={label} onClick={() => openPage(page, experiment)}>
                    <Icon name={icon} size={21} />
                    {label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="showcase" id="lab-virtual">
            <div className="horizon-glow" aria-hidden="true" />
            <div className="showcase-label">
              <span>
                <i className="status-dot" /> PRATINJAU LAB INTERAKTIF
              </span>
              <span>
                RUANG 01 <i /> KIMYLAB
              </span>
            </div>
            <div className="showcase-stage">
              <Telemetry model={model} />
              <SafetyPanel model={model} />
              {lab(false)}
            </div>
          </div>
          <div className="showcase-note">
            <Icon name="info" size={14} /> Coba langsung di pratinjau, atau buka lab layar penuh
            untuk ruang kerja yang lebih luas.
          </div>
        </section>
        <section className="feature-section" id="fitur">
          <div className="section-inner">
            <div className="feature-heading">
              <div>
                <span className="eyebrow">
                  <Icon name="grid" size={15} /> DIBUAT UNTUK BELAJAR
                </span>
                <h2>
                  Alat, reaksi, dan analisis data.
                  <br />
                  <span>Semua berjalan mulus di KimyLab.</span>
                </h2>
              </div>
              <button className="text-button" onClick={() => openPage("fitur")}>
                Lihat semua 25 fitur lab <Icon name="arrow" size={17} />
              </button>
            </div>
            <div className="feature-rows">
              {rows.map((row, index) => (
                <div className="feature-row" key={row.title}>
                  <div className="row-description">
                    <span className="row-number">/ 0{index + 1}</span>
                    <h3>{row.title}</h3>
                    <p>{row.description}</p>
                  </div>
                  {row.features.map(({ title, description, icon, page }, i) => (
                    <button
                      key={title}
                      className={`feature-card tone-${(index + i) % 3}`}
                      onClick={() => openPage(page)}
                    >
                      <span className="feature-icon">
                        <Icon name={icon} size={23} />
                      </span>
                      <span className="feature-arrow">
                        <Icon name="diagonal" size={17} />
                      </span>
                      <strong>{title}</strong>
                      <span>{description}</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bottom-section">
          <div className="bottom-card">
            <div>
              <span className="eyebrow">
                <Icon name="flask" size={15} /> LAB TERBUKA UNTUK SEMUA
              </span>
              <h2>
                Siap Mencoba
                <br />
                Eksperimen Pertamamu?
              </h2>
              <p>Satu klik untuk mulai bereksperimen, tanpa perlu mengunduh apa pun.</p>
              <button className="button button-primary" onClick={() => startLab()}>
                Buka Lab Virtual Sekarang <Icon name="arrow" size={18} />
              </button>
            </div>
            <img
              src="/assets/aistudio/KimiLab_mascot_acf1ec3c.webp"
              alt=""
              loading="lazy"
              width="200"
              height="267"
            />
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>Ruang belajar kimia yang seru, aman, dan bisa diakses dari mana saja.</p>
          </div>
          {footerColumns.map(({ title, links }) => (
            <div className="footer-column" key={title}>
              <h3>{title}</h3>
              {links.map(({ label, page }) => (
                <button
                  key={label}
                  onClick={() => (label === "Lab Virtual" ? startLab() : openPage(page))}
                >
                  {label}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 KimyLab. Semua hak dilindungi.</span>
          <span>
            <i className="status-dot" /> Dibuat untuk pelajar Indonesia
          </span>
        </div>
      </footer>
      {full && (
        <Modal title="Lab Virtual KimyLab" full close={() => setFull(false)}>
          <div className="full-presets" aria-label="Pilihan eksperimen">
            {experiments.map((preset) => (
              <button
                key={preset.id}
                aria-pressed={model.experiment?.id === preset.id}
                onClick={() => model.load(preset)}
              >
                <Icon
                  name={
                    preset.id === "eksoterm" ? "bolt" : preset.id === "endapan" ? "drop" : "flask"
                  }
                  size={16}
                />
                {preset.title}
              </button>
            ))}
          </div>
          {lab(true)}
          <div className="full-panels">
            <Telemetry model={model} />
            <SafetyPanel model={model} />
          </div>
          <p className="simulation-note">
            <Icon name="info" size={15} /> Nilai pH dan suhu adalah ilustrasi untuk pembelajaran,
            bukan hasil pengukuran nyata.
          </p>
        </Modal>
      )}
      {page && (
        <Modal
          key={page}
          title={pageTitles[page]}
          full={page === "partikel"}
          close={() => setPage(null)}
        >
          {page === "partikel" ? (
            <div className="particle-embed">
              <iframe src={particleUrl} title={particleFeature.title} allow="camera" />
              <a href={particleUrl} target="_blank" rel="noopener noreferrer">
                Buka Bola Partikel 3D di tab baru <Icon name="diagonal" size={15} />
              </a>
            </div>
          ) : (
            <div className="dialog-content">{pageContent(page)}</div>
          )}
        </Modal>
      )}
    </>
  );
}
