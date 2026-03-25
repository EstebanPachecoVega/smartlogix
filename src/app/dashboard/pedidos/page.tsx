import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const pedidos = [
  { id: "ORD-001", cliente: "Juan Pérez", total: 1250, estado: "Pendiente" },
  { id: "ORD-002", cliente: "María López", total: 320, estado: "Aprobado" },
  { id: "ORD-003", cliente: "Carlos Ruiz", total: 890, estado: "Enviado" },
];

export default function PedidosPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Pedidos</h1>
      <div className="grid gap-4">
        {pedidos.map((pedido) => (
          <Card key={pedido.id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{pedido.id}</CardTitle>
              <Badge
                variant={
                  pedido.estado === "Pendiente"
                    ? "default"
                    : pedido.estado === "Aprobado"
                    ? "secondary"
                    : "outline"
                }
              >
                {pedido.estado}
              </Badge>
            </CardHeader>
            <CardContent className="flex justify-between items-center">
              <span>{pedido.cliente}</span>
              <span className="font-semibold">${pedido.total}</span>
              <Button variant="outline" size="sm">
                Ver detalle
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}