"use client";

import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

// Datos mock
const productosMock = [
  { id: "1", nombre: "Laptop Gamer", sku: "LP-001", stock: 15, precio: 1200, estado: "Disponible" },
  { id: "2", nombre: "Mouse Inalámbrico", sku: "MS-002", stock: 8, precio: 25, estado: "Bajo stock" },
  { id: "3", nombre: "Teclado Mecánico", sku: "KB-003", stock: 22, precio: 80, estado: "Disponible" },
  { id: "4", nombre: "Monitor 24\"", sku: "MN-004", stock: 0, precio: 180, estado: "Agotado" },
];

export default function InventarioPage() {
  const handleDelete = async (id: string) => {
    toast.success("Producto eliminado (simulado)");
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Inventario</h1>
        <Link href="/dashboard/inventario/nuevo">
          <Button>
            <Plus className="mr-2 h-4 w-4" /> Agregar producto
          </Button>
        </Link>
      </div>
      <div className="border rounded-lg bg-white dark:bg-gray-900">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Producto</TableHead>
              <TableHead>SKU</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Precio</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {productosMock.map((producto) => (
              <TableRow key={producto.id}>
                <TableCell>{producto.id}</TableCell>
                <TableCell className="font-medium">{producto.nombre}</TableCell>
                <TableCell>{producto.sku}</TableCell>
                <TableCell>{producto.stock}</TableCell>
                <TableCell>${producto.precio}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      producto.estado === "Disponible"
                        ? "default"
                        : producto.estado === "Bajo stock"
                        ? "secondary"
                        : "destructive"
                    }
                  >
                    {producto.estado}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex gap-2">
                    <Link href={`/dashboard/inventario/editar/${producto.id}`}>
                      <Button variant="ghost" size="icon">
                        <Pencil className="h-4 w-4" />
                      </Button>
                    </Link>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(producto.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}