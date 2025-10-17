import { useState } from "react";

export default function UploadPDF() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");

  const handleUpload = async () => {
    if (!file) return alert("Selecione um PDF");

    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("http://localhost:8000/upload-pdf", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    setMessage(data.message);
    setFile(null);
  };

  return (
    <div>
      <h2>Enviar PDF</h2>
      <input type="file" accept="application/pdf" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={handleUpload}>Enviar</button>
      {message && <p>{message}</p>}
    </div>
  );
}
