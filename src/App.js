import Board from "./pages/Board";
import Navbar from "./components/Navbar";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <Board />
      </div>
    </>
  );
}
