import './App.css';
import Navbar from '../../components/Navbar';
// import TransactionForm from '../../components/TransactionForm';
import { BrowserRouter, Route ,Link,Routes } from "react-router-dom";

import { Dashboard } from './pages/Dashboard';
import { Transaction } from './pages/Transaction';
import { About } from './pages/About';
import {FinanceProvider} from '../../components/FinanceContext';


function App() {
 
  return (
<>


<BrowserRouter>
<FinanceProvider>
<Navbar title="Personal Finance Tracker" />
 
 <nav className="navhead">
  <Link to="/" >Dashboard</Link>
  <Link to="/transaction" >Transaction</Link>
  <Link to="/About">About</Link>
</nav>
    

<Routes>

<Route path='/' element={<Dashboard />} >
    
</Route>
<Route path='/transaction' element={<Transaction />} >
</Route>
<Route path='/About' element={<About />} >
</Route>
</Routes>
</FinanceProvider>
</BrowserRouter>

      
    </>
  );
}

export default App;