import React from "react";

export default function AttentionPopup({ score, onSimplify, onDismiss }) {
  if (!score || !score.distracted) return null;
  return (
    <div className="fixed bottom-6 right-6 bg-white border rounded-xl shadow-lg p-4 w-72">
      <p className="font-semibold mb-1">Having trouble focusing?</p>
      <p className="text-sm mb-3">Attention score {score.attention_score}/100. Want a simpler explanation?</p>
      <div className="flex gap-2">
        <button className="px-3 py-1 bg-blue-600 text-white rounded" onClick={onSimplify}>Simplify</button>
        <button className="px-3 py-1 border rounded" onClick={onDismiss}>Dismiss</button>
      </div>
    </div>
  );
}
