import './App.css'
import User from './components/User';
import About from './components/About';
import Hobbies from './components/Hobbies';

function App() {

  return (
    <>
    <div className='wrapper'>
      <div className='hero'>
        PERSONAL INFORMATION
      </div>
      <User name="Beatrice" />
      <About />
      <Hobbies />
    </div>
    </>
  );

}

export default App
