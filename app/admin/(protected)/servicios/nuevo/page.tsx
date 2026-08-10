import ServiceForm from "../ServiceForm";
import { createService } from "../actions";

export const dynamic = "force-dynamic";

export default function NuevoServicioPage() {
  return (
    <div>
      <h1>Nuevo servicio</h1>
      <ServiceForm action={createService} />
    </div>
  );
}
