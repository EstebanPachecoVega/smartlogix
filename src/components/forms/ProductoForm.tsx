"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Producto } from "@/types";

interface ProductoFormProps {
  producto?: Producto;
  isEditing?: boolean;
}

export function ProductoForm({ producto, isEditing = false }: ProductoFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categoria, setCategoria] = useState(producto?.categoria || "");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const data = {
      nombre: formData.get("nombre"),
      sku: formData.get("sku"),
      precio: parseFloat(formData.get("precio") as string),
      stock: parseInt(formData.get("stock") as string),
      categoria,
    };
    try {
      const url = isEditing ? `/api/inventario/${producto?.id}` : "/api/inventario";
      const method = isEditing ? "PUT" : "POST";
      // Simular llamada
      // const res = await fetch(url, { method, body: JSON.stringify(data) });
      // if (!res.ok) throw new Error();
      toast.success(isEditing ? "Producto actualizado" : "Producto creado");
      router.push("/dashboard/inventario");
    } catch (error) {
      toast.error(`No se pudo ${isEditing ? "actualizar" : "crear"} el producto`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="nombre">Nombre</Label>
        <Input id="nombre" name="nombre" defaultValue={producto?.nombre} required />
      </div>
      <div>
        <Label htmlFor="sku">SKU</Label>
        <Input id="sku" name="sku" defaultValue={producto?.sku} required />
      </div>
      <div>
        <Label htmlFor="precio">Precio</Label>
        <Input id="precio" name="precio" type="number" step="0.01" defaultValue={producto?.precio} required />
      </div>
      <div>
        <Label htmlFor="stock">Stock</Label>
        <Input id="stock" name="stock" type="number" defaultValue={producto?.stock} required />
      </div>
      <div>
        <Label>Categoría</Label>
        <Select value={categoria} onValueChange={setCategoria}>
          <SelectTrigger>
            <SelectValue placeholder="Seleccionar categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="electronica">Electrónica</SelectItem>
            <SelectItem value="hogar">Hogar</SelectItem>
            <SelectItem value="moda">Moda</SelectItem>
            <SelectItem value="alimentos">Alimentos</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-2">
        <Button type="submit" disabled={loading}>
          Guardar
        </Button>
        <Button type="button" variant="outline" onClick={() => router.back()}>
          Cancelar
        </Button>
      </div>
    </form>
  );
}