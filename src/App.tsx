import './App.css';
import { useTheme } from './context/ThemeContext';
import DataFetcher from './components/DataFetcher';
import Header from './components/Header';

function App() {
  const { theme } = useTheme();
  return (
    <>
      <div className={`${theme === 'light' ? 'bg-white' : 'bg-gray-800'} min-h-screen w-full`}>
        <Header />
        <section className="container text-center pt-10 m-auto">
          <div>
            <h1 className={`${theme === 'light' ? 'text-black' : 'text-white'} text-xl`}>
              Gila Software - Frontend Developer
            </h1>
            <DataFetcher />
          </div>
        </section>
      </div>
    </>
  );
}

export default App;
