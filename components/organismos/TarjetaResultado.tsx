import Cabeza from "../moleculas/Cabeza"; 
import Abajo from  "../moleculas/Abajo";
import Descripcion from  "../atomos/Descripcion";


export default function tarjetaResultado() {
  return (

    <div className="tarjetaResultado">
      <Cabeza />
      <Descripcion />
      <Abajo />
      
    </div>
  );
}