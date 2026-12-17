import React, { useState } from "react";
import { useRAG } from "../hooks/useRAG";

function UploadPage({ onUploaded }) {
  const { uploadFile } = useRAG();
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState("");

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await uploadFile(formData);
    setMsg(res.error || `${res.message}: ${res.pages} pages, ${res.chunks} chunks`);
    if (res.collection_id && onUploaded) onUploaded(res.collection_id);
  };

  return (
    <div>
      <h2>Upload Study Material</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Upload</button>

      <p>{msg}</p>
    </div>
  );
}

export default UploadPage;