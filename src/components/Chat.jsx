import { useState } from "react";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [history, setHistory] = useState([]);

  // Função para enviar pergunta
  const handleAsk = async () => {
    if (!question) return;

    try {
      // Envia a pergunta para a API
      const res = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json();

      // Atualiza o histórico
      setHistory(prev => [...prev, { question, answer: data.answer }]);
      setQuestion("");
    } catch (err) {
      console.error(err);
      setHistory(prev => [...prev, { question, answer: "Erro ao enviar pergunta" }]);
    }
  };

  return (
    <div>
      <h2>Chat IA</h2>
      <input
        type="text"
        value={question}
        onChange={e => setQuestion(e.target.value)}
        placeholder="Digite sua pergunta"
      />
      <button onClick={handleAsk}>Perguntar</button>

      <h3>Histórico de Conversas:</h3>
      <div style={{ border: "1px solid #ccc", padding: "10px", maxHeight: "300px", overflowY: "auto" }}>
        {history.map((item, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <b>Você:</b> {item.question} <br />
            <b>IA:</b> {item.answer}
          </div>
        ))}
      </div>
    </div>
  );
}
