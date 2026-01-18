'use client';

import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import { IdCategoria } from "../types/IdCategoria";
interface Props {
  categoria: IdCategoria;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}
export default function FilaDeCategorias({ categoria, onEdit, onDelete }: Props) {
  return (
    <div className="p-8 grid grid-cols-5 gap-4 border-b-2 border-r-2 border-[#C0C0C0] bg-white rounded-lg shadow-xl hover:bg-gray-30">
      <div className="text-black font-medium ">{categoria.id}</div>
      <div className="text-black uppercase font-bold ">{categoria.nombre}</div>
      <div className="text-black ">{categoria.descripcion}</div>
      <div>
        <span className="bg-[#F0FDFA] text-black px-8 py-4 rounded-full text-sm font-medium">
          {categoria.totalActivos} Activos
        </span>
      </div>
      <div className="flex space-x-2">
        <button
          onClick={() => onEdit(categoria.id)}
          className="p-2 bg-white border-2 border-[#FAFAFA] shadow-md  text-[#008B8B] rounded-xl hover:bg-blue-600 transition"
          aria-label={`Editar categoría ${categoria.nombre}`}>
            <FiEdit2 size={20} />  </button>
        <button
          onClick={() => onDelete(categoria.id)}
          className="p-2 bg-white border-2 border-[#FAFAFA] shadow-md text-[#C62828] rounded-xl hover:bg-red-600 transition"
          aria-label={`Eliminar categoría ${categoria.nombre}`}>
            <FiTrash2 size={20} /> </button>
      </div>
    </div>
  );
}






