import React from "react";

export default function XRayPage({ state }) {
  const r = state.lastResult;
  if (!r) return <p>Take the diagnostic quiz first.</p>;
  const f = r.features || {};
  return (
    <div className="max-w-2xl mx-auto bg-white rounded-xl p-4 shadow">
      <h2 className="text-xl font-semibold">AI X-Ray</h2>
      <p className="my-2">Level: <b>{r.level}</b> (rule margin {r.confidence}, method: {r.method})</p>
      <p className="mb-3">{r.explanation}</p>
      <h3 className="font-semibold">Your quiz features</h3>
      <ul className="text-sm mb-3">{Object.entries(f).map(([k, v]) => <li key={k}>{k}: {typeof v === "number" ? v.toFixed(1) : v}</li>)}</ul>
      <h3 className="font-semibold">Rule trace</h3>
      <ul className="text-sm">{(r.rule_trace || []).map((t, i) => <li key={i}>{t}</li>)}</ul>
      {r.gbm?.shap && <>
        <h3 className="font-semibold mt-3">SHAP (GBM trained on real data)</h3>
        <ul className="text-sm">{Object.entries(r.gbm.shap).map(([k, v]) => <li key={k}>{k}: {v}</li>)}</ul></>}
    </div>
  );
}
