import "./App.css";
import ButtonComponent from "./components/ButtonComponent";
import HeaderComponent from "./components/HeaderComponent";
import MostrarJSONComponent from "./components/MostrarJSONComponent";
function App() {
  return (
    <>
      <HeaderComponent></HeaderComponent>
      <div>
        <h2>Instruccioens de uso</h2>
        <ol>
          <li>Escribe tu consuta</li>
          <li>Obten tu respuesta</li>
        </ol>
        <MostrarJSONComponent></MostrarJSONComponent>
        
      </div>
    </>
  );
}

export default App;
