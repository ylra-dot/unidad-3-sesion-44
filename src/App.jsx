
import './App.css'
import { Contador } from './componentes/contador'
import { Ambiente } from './componentes/Ambiente'

export function App() {
  //Estructuracion 
  const animales = ['perro', 'gato', 'pez', 'loro', 'tortuga']  
  //Desestructturacion
  const [animal1, animal2, animal3, animal4, animal5] = animales
  console.log(animal1)
  console.log(animal2)
  console.log(animal3)
  console.log(animal4)
  console.log(animal5)

  return (
    <>
    <h1>Contador</h1>
    <Contador /> 
    

    <div>
       <Ambiente/>
    </div>
   
    </>
  )
}



export default App
