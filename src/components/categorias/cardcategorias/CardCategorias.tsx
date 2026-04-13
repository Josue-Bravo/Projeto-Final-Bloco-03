import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria"

interface CardCategoriaProps {
    categoria: Categoria
  }

function CardCategorias({categoria}: CardCategoriaProps) {
    return (
        <div className='border border-slate-200 flex flex-col rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:scale-[1.01] transition-all duration-300 bg-white'>

    {/* HEADER */}
    <header className='py-3 px-6 bg-linear-to-r from-blue-600 to-emerald-500 text-white font-semibold text-lg tracking-wide'>
        Categoria
    </header>

    {/* CONTEÚDO */}
    <div className="flex flex-col gap-3 px-6 py-9 bg-slate-50">

        <h2 className='text-xl font-bold text-slate-800'>
            {categoria.nome}
        </h2>
    </div>

    {/* BOTÕES */}
    <div className="flex border-t">

        <Link
            to={`/editarcategoria/${categoria.id}`}
            className='w-full text-white bg-blue-500 hover:bg-blue-700 flex items-center justify-center py-2 text-sm font-medium transition-colors'>
            Editar
        </Link>

        <Link
            to={`/deletarcategoria/${categoria.id}`}
            className='w-full text-white bg-emerald-500 hover:bg-red-600 flex items-center justify-center py-2 text-sm font-medium transition-colors'>
            Deletar
        </Link>

    </div>

</div>
    );
}

export default CardCategorias;