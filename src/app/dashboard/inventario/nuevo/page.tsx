import { ProductoForm } from "@/components/forms/ProductoForm";

export default function NuevoProductoPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Nuevo producto</h1>
      <ProductoForm />
    </div>
  );
}