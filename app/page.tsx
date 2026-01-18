'use client';
import Encabezado from "./components/Encabezado";
import TablaDeCategorias from "./components/TablaDeCategorias";
import { categories } from "@/data/categories";
export default function Home() {
  const handleEdit = (id: number) => {
    console.log(`Editar categoría con ID: ${id}`);
  };
  const handleDelete = (id: number) => {
    console.log(`Eliminar categoría con ID: ${id}`);
  };
  return (
    <div className="p-8 flex flex-col gap-1"> 
      <div>
        <Encabezado />
      </div>
      <div className="overflow-x-auto">  
        <TablaDeCategorias
          categories={categories}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

