import Last from "../atomos/Last"; 
import Fecha from "../atomos/Fecha";  /* export atomos */


export default function Precios() {
  return (
    <div className="abajo">
      <Last />
      <Fecha />
    </div>
  );
}