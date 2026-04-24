import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Game from "./pages/Game";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <BrowserRouter>
      <main className="min-h-screen w-full">
        <Toaster position="top-center" reverseOrder={false} />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/game" element={<Game />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;