import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ClipLoader } from "react-spinners"
import type Categoria from "../../../models/Categoria"
import { deletar, listar } from "../../../services/Service"

function DeletarCategoria() {

    const navigate = useNavigate()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await listar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            alert('Tema não encontrado!')
            console.error(error)
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    async function deletarCategoria() {
        setIsLoading(true)

        try {
            await deletar(`/categorias/${id}`)

            alert('Categoria apagada com sucesso')

        } catch (error) {
            alert('Erro ao apagar a categoria')
            console.error(error)
        }

        setIsLoading(false)
        retornar()
    }

    function retornar() {
        navigate("/categorias")
    }

    return (
        <div className='container w-full max-w-md px-4 pt-4 mx-auto md:pt-6'>

            <h1 className='py-4 text-3xl text-center md:text-4xl font-bold text-slate-800'>
                Deletar Categoria
            </h1>

            <p className='mb-6 text-base font-medium text-center text-slate-600 md:text-lg'>
                Você tem certeza de que deseja apagar a categoria a seguir?
            </p>

            <div className='border border-slate-200 flex flex-col rounded-2xl overflow-hidden shadow-md'>

                {/* HEADER */}
                <header className='py-3 px-6 bg-gradient-to-r from-blue-600 to-emerald-500 text-white font-semibold text-lg tracking-wide'>
                    Categoria
                </header>

                {/* CONTEÚDO */}
                <div className='px-6 py-6 bg-slate-50 flex flex-col gap-3'>

                    <h2 className='text-xl font-bold text-slate-800'>
                        {categoria.nome}
                    </h2>

                    <span className='text-sm text-red-500 font-medium'>
                        ⚠️ Esta ação não pode ser desfeita
                    </span>

                </div>

                {/* BOTÕES */}
                <div className="flex border-t">

                    <button
                        className='w-full py-2 text-sm font-medium bg-slate-200 text-slate-700 hover:bg-slate-300 transition-colors'
                        onClick={retornar}
                    >
                        Cancelar
                    </button>

                    <button
                        className='w-full flex items-center justify-center py-2 text-sm font-medium text-white bg-red-700 hover:bg-red-600 transition-colors'
                        onClick={deletarCategoria}
                    >
                        {isLoading ? (
                            <ClipLoader color="#ffffff" size={20} />
                        ) : (
                            "Confirmar"
                        )}
                    </button>

                </div>

            </div>
        </div>
    )
}
export default DeletarCategoria