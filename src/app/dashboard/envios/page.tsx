import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const envios = [
  { id: "ENV-001", pedido: "ORD-001", destino: "Calle 123, Santiago", estado: "En reparto" },
  { id: "ENV-002", pedido: "ORD-002", destino: "Av. Principal 456, Valparaíso", estado: "Entregado" },
  { id: "ENV-003", pedido: "ORD-003", destino: "Pasaje Los Olivos 789, Concepción", estado: "Preparando" },
];

export default function EnviosPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Envíos</h1>
      <div className="grid gap-4">
        {envios.map((envio) => (
          <Card key={envio.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{envio.id}</CardTitle>
              <Badge
                variant={
                  envio.estado === "Entregado"
                    ? "default"
                    : envio.estado === "En reparto"
                    ? "secondary"
                    : "outline"
                }
              >
                {envio.estado}
              </Badge>
            </CardHeader>
            <CardContent>
              <p>Pedido: {envio.pedido}</p>
              <p className="text-sm text-muted-foreground">{envio.destino}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}