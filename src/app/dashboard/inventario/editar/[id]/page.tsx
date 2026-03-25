import { ProductoForm } from "@/components/forms/ProductoForm";
import { notFound } from "next/navigation";

// Esta función debería obtener el producto desde la API, aquí simulamos
async function getProducto(id: string) {
  // En realidad sería fetch
  return {
    id,
    nombre: "Laptop Gamer",
    sku: "LP-001",
    precio: 1200,
    stock: 15,
    categoria: "electronica",
  };
}

export default async function EditarProductoPage({ params }: { params: { id: string } }) {
  const producto = await getProducto(params.id);
  if (!producto) notFound();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Editar producto</h1>
      <ProductoForm producto={producto} isEditing />
    </div>
  );
}