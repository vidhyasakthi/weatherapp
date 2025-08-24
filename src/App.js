import Header from './components/Header';
import Middle from './components/Middle';
import './App.css';


function App() {
  return (
       <div className='bg-black p-16'>
        <div className='bg-[#4CDD7E] p-10 border rounded-md'>
          
          <Header/>
          <Middle/>
              
        </div>
       </div>
  )
}

export default App;