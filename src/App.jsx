import Chat from "./components/Chat";
import UploadPDF from "./components/UploadPDF";

function App() {
  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "0 auto" }}>
      <h1>PDF IA</h1>
      <UploadPDF />
      <hr />
      <Chat />
    </div>
  );
}

export default App;
