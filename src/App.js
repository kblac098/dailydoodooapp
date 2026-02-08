import './App.css';
import bran from './images/B.jpg';
import koko from './images/K.jpg';

function App() {
  return (
       <div className="App">
         <header className="App-header">
           <h1>
             Welcome to the Daily Doo Doo!
           </h1>
           <br />
           <h3>Who are you here for?</h3>
           <ul className="App-doge">
             <li>Brandi<img src={bran} className="App-doge-bran" alt=""/></li>
             <li>Koko<a className="App-doge-koko-link" href="https://en.wikipedia.org/wiki/Rat"><img src={koko} className="App-doge-koko" alt=""/></a></li>
            </ul>
         </header>
       </div>
  );
}

export default App;
