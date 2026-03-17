import './App.css';
import Compteur from './Compteur';
import FocusInput from './FocusInput';
import CompteurRendu from './CompteurRendu';
import ListeArticles from './ListeArticles';
import Timer from './Timer';

function App() {
  return (
      <div className="container">
        <h1>Hooks React Avancés</h1>

        <div className="card">
          <h2>useReducer</h2>
          <Compteur />
        </div>

        <div className="card">
          <h2>useRef (Focus)</h2>
          <FocusInput />
        </div>

        <div className="card">
          <h2>Compteur de rendu</h2>
          <CompteurRendu />
        </div>

        <div className="card">
          <h2>Custom Hook (useFetch)</h2>
          <ListeArticles />
        </div>

        <div className="card">
          <h2>Timer</h2>
          <Timer />
        </div>
      </div>
  );
}

export default App;