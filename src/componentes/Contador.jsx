import { useState } from "react";

export function Contador(){
    let [contador, setContador] = useState(0)
     

    return(<>
     <div>
        <button onClick={() => setContador(contador + 1)}>incrementar +1</button>
        <button onClick={() => setContador(contador - 1)}>decrementar -1</button>
        <h2>Contador: {contador}</h2>
     </div>
    </>)

}
