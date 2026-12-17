import React, { useRef, useState } from "react";
import { useRAG } from "../hooks/useRAG";

export default function QuizPage({ state, setState }) {
  const { generateQuiz, evaluateQuiz } = useRAG();
  const [qs, setQs] = useState([]);
  const [i, setI] = useState(0);
  const [resp, setResp] = useState([]);
  const [hint, setHint] = useState(false);
  const [err, setErr] = useState("");
  const t0 = useRef(Date.now());

  const start = async () => {
    setErr(""); setResp([]); setI(0);
    const r = await generateQuiz({ collection_id: state.collection, level: state.level, n: 5 });
    if (r.error) return setErr(r.error);
    setQs(r.questions); t0.current = Date.now();
  };

  const answer = async (idx) => {
    const q = qs[i];
    const next = [...resp, { selected: idx, correct: q.correct_index, time_sec: (Date.now() - t0.current) / 1000,
                             hint_used: hint, qtype: q.qtype || "conceptual", notation_error: false }];
    setResp(next); setHint(false); t0.current = Date.now();
    if (i + 1 < qs.length) return setI(i + 1);
    const res = await evaluateQuiz({ responses: next });          // updates the learner model
    setState((s) => ({ ...s, level: res.level, lastResult: res }));
    setQs([]);
  };

  if (!state.collection) return <p>Upload material on the Learn page first.</p>;
  return (
    <div className="max-w-2xl mx-auto">
      {err && <p className="text-red-600">{err}</p>}
      {!qs.length && <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={start}>Start diagnostic quiz</button>}
      {qs[i] && (
        <div className="bg-white rounded-xl p-4 shadow">
          <p className="text-sm text-gray-500">Question {i + 1}/{qs.length}</p>
          <p className="font-semibold my-2">{qs[i].question}</p>
          {qs[i].options.map((o, k) => (
            <button key={k} className="block w-full text-left border rounded p-2 my-1 hover:bg-blue-50" onClick={() => answer(k)}>{o}</button>
          ))}
          {qs[i].hint && <button className="text-sm underline mt-2" onClick={() => setHint(true)}>Show hint</button>}
          {hint && <p className="text-sm text-gray-600">{qs[i].hint}</p>}
        </div>
      )}
      {state.lastResult && !qs.length && <p className="mt-3">Last result: {state.lastResult.score}% → <b>{state.lastResult.level}</b> (see X-Ray)</p>}
    </div>
  );
}
