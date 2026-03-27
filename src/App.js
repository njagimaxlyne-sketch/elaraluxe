// import logo from './logo.svg';
// main component
import './App.css';
import 'bootstrap/dist/css/bootstrap.css'
import Signup from './components/Signup';
import Signin from './components/Signin';
import GetProducts from './components/GetProduct';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import AddProduct from './components/AddProduct';
import Navbar from './components/Navbar';
import { Carousel } from 'bootstrap';
import MakePayment from './components/MakePayment';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1 className='elara-luxe'><b>ELARA LUXE</b></h1> 
        </header>
        <Navbar/>
      </div>
      <Routes>
        <Route path='/signup' element={<Signup />} />
        <Route path='/signin' element={<Signin/>}/>
        <Route path='/addproduct' element={<AddProduct/>}/>
        <Route path='/' element={<GetProducts/>}/>
        <Route path='/caurosel'element={<Carousel/>}/>
        <Route path='/makepayment'element={<MakePayment/>}/>
        


      </Routes>
    </Router>
  );
}

export default App;
