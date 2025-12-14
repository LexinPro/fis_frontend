import React, { useMemo } from "react";
import Label from "../../common/Label";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

// Простая палитра
const colorFor = (i) =>
  ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b", "#e377c2"][i % 7];

// Функции принадлежности (с защитой, возвращают null при некорректных params)
const ZSpline = (params = [], x) => {
  const a = Number(params[0]);
  const b = Number(params[1]);
  if (x <= a) return 1;
  if (x >= b) return 0;
  const mid = (a + b) / 2;
  if (a < x && x <= mid) return 1 - 2 * ((x - a) / (b - a)) ** 2;
  if (mid < x && x <= b) return 2 * ((x - b) / (b - a)) ** 2;
  return null;
};

const SSpline = (params = [], x) => {
  const a = Number(params[0]);
  const b = Number(params[1]);
  if (x <= a) return 0;
  if (x >= b) return 1;
  const mid = (a + b) / 2;
  if (a < x && x <= mid) return 2 * ((x - a) / (b - a)) ** 2;
  if (mid < x && x <= b) return 1 - 2 * ((x - b) / (b - a)) ** 2;
  return null;
};

const Bell = (params = [], x) => {
  const a = Number(params[0]);
  const b = Number(params[1]);
  const c = Number(params[2]);
  const d = Number(params[3]);
  if (x <= a) return 0;
  if (a < x && x <= b) return SSpline([a, b], x);
  if (b < x && x <= c) return 1;
  if (c < x && x <= d) return ZSpline([c, d], x);
  if (x > d) return 0;
  return null;
};

const ZLine = (params = [], x) => {
  // const a = Number(params[0]);
  // const b = Number(params[1]);
  // if (x <= a) return 1;
  // if (x >= b) return 0;
  // return (b - x)/(b - a);
  return ZSpline(params, x)
};

const SLine = (params = [], x) => {
  // const a = Number(params[0]);
  // const b = Number(params[1]);
  // if (x <= a) return 0;
  // if (x >= b) return 1;
  // return (x - a)/(b - a);
  return SSpline(params, x);
};

const Triangle = (params = [], x) => {
  const a = Number(params[0]);
  const b = Number(params[1]);
  const c = Number(params[2]);
  const d = Number(params[3]);
  if (x <= a) return 0;
  if (a < x && x <= b) return SLine([a, b], x);
  if (b < x && x <= c) return 1;
  if (c < x && x <= d) return ZLine([c, d], x);
  if (x > c) return 0;
  return null;
};

const GraphPanel = ({ variable, points = 1000, height = 300 }) => {
  const functions = useMemo(() => {
    if (!variable || !variable.terms) return [];

    return Object.values(variable.terms)
      .map((term) => {
        const mf = term.membership_function || {};
        let fn = null;
        const type = mf.type || "";

        if (type === "Z-spline") fn = (x) => ZSpline(mf.params, x);
        else if (type === "S-spline") fn = (x) => SSpline(mf.params, x);
        else if (type === "Bell") fn = (x) => Bell(mf.params, x);
        else if (type === "Z-line") fn = (x) => ZLine(mf.params, x);
        else if (type === "S-line") fn = (x) => SLine(mf.params, x);
        else if (type === "Trapezoidal") fn = (x) => Triangle(mf.params, x);

        return {
          name: term.second_name || term.name || "term",
          fn,
        };
      })
      .filter((t) => t.fn);
  }, [variable]);

  const data = useMemo(() => {
    if (!variable || !Array.isArray(variable.universe) || functions.length === 0) return [];

    const start = Number(variable.universe[0]);
    const end = Number(variable.universe[1]);
    if (!isFinite(start) || !isFinite(end) || start === end) return [];

    const n = Math.max(2, Math.floor(Number(points) || 0));
    const step = (end - start) / (n - 1);
    const result = [];

    for (let i = 0; i < n; i++) {
      const x = start + step * i;
      const row = { x: x.toFixed(3) };
      functions.forEach((f, idx) => {
        try {
          const v = f.fn(x);
          row[`f${idx}`] = typeof v === "number" && isFinite(v) ? v.toFixed(3) : null;
        } catch (err) {
          row[`f${idx}`] = null;
        }
      });
      result.push(row);
    }

    return result;
  }, [variable, functions, points]);

  // Рендер
  return (
    <div style={{ width: "100%", height: height }}>
      <Label padding="55px">График</Label>
      <ResponsiveContainer width="100%" height="100%" style={{
        marginTop: "15px"
      }}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: 8, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="x" type="number" domain={["dataMin", "dataMax"]} tickFormatter={(v) => Number.isFinite(v) ? Number(v).toFixed(2) : v} />
          <YAxis />
          <Tooltip />
          <Legend /> {/* ОПУСТИТЬ ЛЕГЕНДУ */}
          {functions.map((f, idx) => (
            <Line
              key={`${f.name}-${idx}`}
              dataKey={`f${idx}`}
              name={f.name}
              dot={false}
              stroke={colorFor(idx)}
              isAnimationActive={false}
              connectNulls={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GraphPanel;
