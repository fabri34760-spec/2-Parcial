import Numero from "../atomos/Numero"; 
import Agenda from "../atomos/Agenda";  /* export atomos */
import Sa from "../atomos/Sa";

export default function Cabeza() {
  return (
    <div className="cabeza">
      <Numero />
      <Agenda />
      <Sa />
    </div>
  );
}