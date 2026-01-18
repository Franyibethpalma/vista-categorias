'use client';
import FilaDeCategorias from "./FilaDeCategorias";
import { IdCategoria } from "../types/IdCategoria";
interface Props {
  categories: IdCategoria[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}
export default function TablaDeCategorias({ categories, onEdit, onDelete }: Props) {
  if (!categories || categories.length === 0) {
    return <div className="p-4 text-red-500">NO HAY CATEGORÍAS DISPONIBLES.</div>;
  }
  return (
    <div className="bg-transparent p-4"> 
    <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="bg-[#F0FDFA] p-4 grid grid-cols-5 gap-4 font-bold text-black ">
        <div>ID CATEGORÍA</div>
        <div>NOMBRE</div>
        <div>DESCRIPCIÓN</div>
        <div>TOTAL ACTIVOS</div>
        <div>ACCIONES</div>
      </div>
      {categories.map((categoria) => (
        <FilaDeCategorias
          key={categoria.id}
          categoria={categoria}
          onEdit={onEdit}
          onDelete={onDelete} />
      ))}
       </div>
    </div>
  );
}
