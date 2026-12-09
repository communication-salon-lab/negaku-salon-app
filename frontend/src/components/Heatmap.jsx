import { useEffect, useState } from 'react';

// 毎週変えるのは public/data/heatmap.csv と public/data/meta.json だけ。
// 色の基準を固定し、週によって同じ人数が違う色にならないようにする。
const COLOR_MIN = [243, 244, 234]; // 0人の色
const COLOR_MAX = [112, 135, 67]; // FIXED_MAX 人以上の色
const FIXED_MAX = 18;
const DAYS = ['月', '火', '水', '木', '金'];
const PERIODS = ['1限', '2限', '昼休み', '3限', '4限', '5限', '6限', '6限以降'];

function parseCsv(csv) {
  const lines = csv
    .replace(/^﻿/, '')
    .trim()
    .split(/\r?\n/)
    .map((line) => line.split(',').map((s) => s.trim().replace(/^"(.*)"$/, '$1'))); // R の write.csv が付ける "" を外す
  if (lines.length !== PERIODS.length + 1 || lines[0].join(',') !== ['時限', ...DAYS].join(',')) {
    throw new Error('CSVの見出しまたは行数が正しくありません。');
  }
  return lines.slice(1).map((fields, i) => {
    if (fields.length !== DAYS.length + 1 || fields[0] !== PERIODS[i]) {
      throw new Error(`${i + 2}行目の時限または列数が正しくありません。`);
    }
    return fields.slice(1).map((raw) => {
      const n = Number(raw);
      if (raw === '' || !Number.isFinite(n) || n < 0) throw new Error(`数値が不正です: ${raw}`);
      return raw;
    });
  });
}

function colorFor(value) {
  const t = Math.max(0, Math.min(1, value / FIXED_MAX));
  const rgb = COLOR_MIN.map((start, i) => Math.round(start + (COLOR_MAX[i] - start) * t));
  return { backgroundColor: `rgb(${rgb.join(',')})`, color: t >= 0.72 ? '#fff' : '#2d4558' };
}

const Heatmap = () => {
  const [rows, setRows] = useState(null);
  const [meta, setMeta] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      fetch('/data/heatmap.csv', { cache: 'no-store' }),
      fetch('/data/meta.json', { cache: 'no-store' }),
    ])
      .then(async ([csvRes, metaRes]) => {
        if (!csvRes.ok || !metaRes.ok) throw new Error('データファイルを読み込めませんでした。');
        setRows(parseCsv(await csvRes.text()));
        setMeta(await metaRes.json());
      })
      .catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-red-700 text-center mt-6">表示できませんでした: {error}</p>;
  if (!rows) return null;

  return (
    <div className="w-[calc(100%-2rem)] max-w-4xl mt-6 md:mt-8 p-4 md:p-8 bg-white rounded-xl md:rounded-2xl shadow-soft text-[#2d4558]">
      <div className="grid grid-cols-[auto_repeat(5,minmax(0,1fr))] gap-1 text-sm md:text-lg">
        {rows.map((values, row) => [
          <div key={PERIODS[row]} className="flex items-center justify-end pr-2 md:pr-4 font-bold whitespace-nowrap">
            {PERIODS[row]}
          </div>,
          ...values.map((value, col) => (
            <div
              key={`${row}-${col}`}
              title={`${DAYS[col]}曜日 ${PERIODS[row]}: 平均${value}人`}
              className="h-10 md:h-14 rounded md:rounded-lg flex items-center justify-center tabular-nums"
              style={colorFor(Number(value))}
            >
              {value}
            </div>
          )),
        ])}
        <div></div>
        {DAYS.map((day) => (
          <div key={day} className="text-center font-bold pt-1">
            {day}
          </div>
        ))}
      </div>

      {/* 凡例 */}
      <div className="flex items-center justify-center gap-3 mt-4 text-xs md:text-sm">
        <span className="font-bold">平均人数</span>
        <span>0</span>
        <div className="w-40 md:w-60 h-3 rounded bg-gradient-to-r from-[#f3f4ea] to-[#708743]"></div>
        <span>{FIXED_MAX}+</span>
      </div>

      {meta && (
        <p className="text-center mt-4 text-sm md:text-base">
          {meta.period_note}（{meta.updated_at}最終更新）
        </p>
      )}
    </div>
  );
};

export default Heatmap;
