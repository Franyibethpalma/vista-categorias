export default function Encabezado() {
  return (
   <div className="flex justify-between items-end mb-8 px-12 ">
    <div>
     <h1 className="text-4xl font-bold text-black font-micro">Categorías de activos</h1>
       <p className="text-black mt-2 text-2xl font-archivo">Clasificación de equipos.</p>
     </div>
      <button className=" bg-[#0066FF] text-white px-16 py-4 rounded-lg hover:bg-[#0B2545]  font-archivo  mt-4">         
        +   Nueva categoría
      </button> 
         </div>            
        );
}

