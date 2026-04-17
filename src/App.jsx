import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Why from "./sections/Why";
import Retail from "./sections/Retail";
import Luxury from "./sections/Luxury";
import Dining from "./sections/Dining";
import Entertainment from "./sections/Entertainment";
import Events from "./sections/Events";
function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Why/>
      <Retail />
      <Luxury/>
      <Dining/>
      <Entertainment/>
      <Events/>
    </div>
  );
}

export default App;