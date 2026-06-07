// src/App.jsx
import Layout from './components/Layout/Layout';


// 1. O CSS global do Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';

// 2. O CSS do seu Layout (Entra em components, depois em Layout)
import './components/Layout/style.css';


function App() {
  return (
    <Layout />
  );
}

export default App;