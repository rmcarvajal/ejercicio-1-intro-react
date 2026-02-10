
import './App.css'
import { Product } from './components/Product'
function App() {


  return (
    <>
    <div className='product-showcase'>

    <Product name="Big Shoe" price="159" desc="It's just a shoe, but of the big variety."/>
    <Product name="Lamp" price="24" desc="Light up your life."/>
    <Product name="Frog" price="5" desc="idk i found it outside :p"/>
    <Product name="Old sock" price="1" desc="Can't find the other one."/>
    <Product name="The sinister potion" price="99999" desc="It is forbidden!"/>                
    </div>

    </>
  )
}

export default App
