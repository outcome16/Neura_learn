import React, { useState } from "react";
import Learn from "./components/LearnPage";
import Quiz from "./components/QuizPage";
import XRay from "./components/XRayPage";
import Analytics from "./components/AnalyticsPage";

export default function App() {
  const [page, setPage] = useState("learn");
  // shared learner model: collection, level (updated by the quiz), last result
  const [state, setState] = useState({ collection: null, level: "beginner", lastResult: null });
  const nav = [["learn", "📘"], ["quiz", "📝"], ["xray", "🧠"], ["analytics", "📊"]];
  return (
    <div className="flex h-screen">
      <div className="w-20 bg-white border-r flex flex-col items-center py-6 gap-6 shadow-card">
        {nav.map(([k, icon]) => <button key={k} onClick={() => setPage(k)} className="hover:scale-110 transition">{icon}</button>)}
      </div>
      <div className="flex-1 p-6 overflow-auto">
        {page === "learn" && <Learn state={state} setState={setState} />}
        {page === "quiz" && <Quiz state={state} setState={setState} />}
        {page === "xray" && <XRay state={state} />}
        {page === "analytics" && <Analytics state={state} />}
      </div>
    </div>
  );
}
