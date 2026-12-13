import { useState } from "react";
import Icon from "./Icon";

const elements = [
  ["H", "Hidrogen", "1.008", "1s¹", 1, 1],
  ["He", "Helium", "4.003", "1s²", 18, 1],
  ["Li", "Litium", "6.94", "[He] 2s¹", 1, 2],
  ["Be", "Berilium", "9.012", "[He] 2s²", 2, 2],
  ["B", "Boron", "10.81", "[He] 2s² 2p¹", 13, 2],
  ["C", "Karbon", "12.011", "[He] 2s² 2p²", 14, 2],
  ["N", "Nitrogen", "14.007", "[He] 2s² 2p³", 15, 2],
  ["O", "Oksigen", "15.999", "[He] 2s² 2p⁴", 16, 2],
  ["F", "Fluorin", "18.998", "[He] 2s² 2p⁵", 17, 2],
  ["Ne", "Neon", "20.180", "[He] 2s² 2p⁶", 18, 2],
  ["Na", "Natrium", "22.990", "[Ne] 3s¹", 1, 3],
  ["Mg", "Magnesium", "24.305", "[Ne] 3s²", 2, 3],
  ["Al", "Aluminium", "26.982", "[Ne] 3s² 3p¹", 13, 3],
  ["Si", "Silikon", "28.085", "[Ne] 3s² 3p²", 14, 3],
  ["P", "Fosfor", "30.974", "[Ne] 3s² 3p³", 15, 3],
  ["S", "Belerang", "32.06", "[Ne] 3s² 3p⁴", 16, 3],
  ["Cl", "Klorin", "35.45", "[Ne] 3s² 3p⁵", 17, 3],
  ["Ar", "Argon", "39.948", "[Ne] 3s² 3p⁶", 18, 3],
] as const;

export function PeriodicTable() {
  const [selected, setSelected] = useState(0);
  const [symbol, name, mass, configuration, group, period] = elements[selected];
  const behavior =
    group === 18
      ? "Gas mulia, umumnya tidak reaktif."
      : group === 17
        ? "Halogen, cenderung menerima satu elektron."
        : group === 1 && selected !== 0
          ? "Logam alkali, mudah melepas satu elektron."
          : group === 2
            ? "Logam alkali tanah, cenderung membentuk ion bermuatan +2."
            : "Reaktivitas bergantung pada pasangan reaksi dan kondisi.";
  return (
    <>
      <p>Jelajahi 18 unsur pertama. Pilih unsur untuk melihat detailnya.</p>
      <div className="period-scroll">
        <div className="period-grid">
          {elements.map(([symbol, name, , , col, row], index) => (
            <button
              key={symbol}
              style={{ gridColumn: col, gridRow: row }}
              aria-label={name}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              <small>{index + 1}</small>
              {symbol}
            </button>
          ))}
        </div>
      </div>
      <div className="element-detail">
        <span>{symbol}</span>
        <div>
          <h3>{name}</h3>
          <p>
            Nomor atom {selected + 1} · Massa atom {mass} u · Golongan {group} · Periode {period}
          </p>
          <code>{configuration}</code>
          <p>{behavior}</p>
        </div>
      </div>
    </>
  );
}

const questions = [
  [
    "Kenapa fenolftalein berubah warna?",
    "Bentuk molekul fenolftalein berubah saat kondisi larutan menjadi basa. Bentuk tersebut menyerap cahaya secara berbeda sehingga larutan terlihat merah muda hingga magenta.",
  ],
  [
    "Mengapa muncul endapan putih?",
    "Ion perak dan ion klorida membentuk perak klorida (AgCl), garam yang sukar larut dalam air. Padatan halusnya terlihat seperti awan putih sebelum mengendap.",
  ],
  [
    "Apa artinya reaksi eksoterm?",
    "Reaksi eksoterm melepaskan energi ke lingkungan. Di simulasi magnesium dan asam, sensor memperlihatkan kenaikan suhu dan labu menampilkan gelembung hidrogen.",
  ],
];

export function ConceptGuide() {
  return (
    <div className="question-list">
      {questions.map(([question, answer]) => (
        <details key={question}>
          <summary>
            {question}
            <Icon name="down" size={16} />
          </summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}
