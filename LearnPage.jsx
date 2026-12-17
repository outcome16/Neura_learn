import React, { useState } from "react";
import { useRAG } from "../hooks/useRAG";
import { useAttention } from "../hooks/useAttention";
import AttentionPopup from "./AttentionPopup";
import UploadPage from "./UploadPage";

const SESSION_ID = Math.random().toString(36).slice(2);

export default function LearnPage({ state, setState }) {
  const { askQuestion } = useRAG();
  const [q, setQ] = useState("");
  const [msgs, setMsgs] = useState([]);
  const [busy, setBusy] = useState(false);
  const [camera, setCamera] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const { score, error } = useAttention(camera);

  const send = async (question, force_mode) => {
    if (!state.collection) return alert("Upload study material first.");
    setBusy(true);
    const res = await askQuestion({ question, collection_id: state.collection, level: state.level,
                                    session_id: SESSION_ID, force_mode });
    setMsgs((m) => [...m, { q: question, res }]);
    setBusy(false);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <UploadPage onUploaded={(c) => setState((s) => ({ ...s, collection: c }))} />
      <div className="my-3 text-sm">
        Level: <b>{state.level}</b> · Collection: <b>{state.collection || "none"}</b> ·{" "}
        <label><input type="checkbox" checked={camera} onChange={(e) => { setCamera(e.target.checked); setDismissed(false); }} /> attention monitoring (webcam, local only)</label>
        {error && <span className="text-red-600"> · {error}</span>}
      </div>
      <div className="space-y-3">
        {msgs.map((m, i) => (
          <div key={i} className="bg-white rounded-xl p-3 shadow">
            <p className="font-semibold">{m.q}</p>
            {m.res.error && <p className="text-red-600">{m.res.error}</p>}
            {m.res.drift && (
              <div className="text-amber-700">
                <p>{m.res.message}</p>
                {m.res.quiz && <p className="mt-1"><b>{m.res.quiz.question}</b></p>}
              </div>
            )}
            {m.res.answer && <><p className="whitespace-pre-wrap">{m.res.answer}</p>
              <p className="text-xs text-gray-500 mt-1">mode: {m.res.mode_used} · {m.res.timing_s?.total}s</p></>}
          </div>
        ))}
      </div>
      <div className="flex gap-2 mt-4">
        <input className="flex-1 border rounded p-2" value={q} onChange={(e) => setQ(e.target.value)}
               onKeyDown={(e) => e.key === "Enter" && !busy && q && (send(q), setQ(""))} placeholder="Ask about your material…" />
        <button disabled={busy || !q} className="px-4 py-2 bg-blue-600 text-white rounded" onClick={() => { send(q); setQ(""); }}>
          {busy ? "…" : "Ask"}
        </button>
      </div>
      {!dismissed && <AttentionPopup score={score}
        onSimplify={() => { setDismissed(true); const last = msgs[msgs.length - 1]; if (last) send("Explain this more simply: " + last.q, "story"); }}
        onDismiss={() => setDismissed(true)} />}
    </div>
  );
}
