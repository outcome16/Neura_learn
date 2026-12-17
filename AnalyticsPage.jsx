import React from "react";

export default function AnalyticsPage({ state }) {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-xl font-semibold mb-2">Session summary</h2>
      <p>Current level: <b>{state.level}</b></p>
      <p>Last quiz score: {state.lastResult ? `${state.lastResult.score}%` : "—"}</p>
    </div>
  );
}
