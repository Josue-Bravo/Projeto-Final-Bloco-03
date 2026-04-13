import { useEffect, useState, type ChangeEvent, type SyntheticEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { atualizar, cadastrar, listar } from "../../../services/Service";

function FormCategoria() {

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await listar(`/categorias/${id}`, setCategoria)
        } catch (error: any) {
            alert('Categoria não encontrada!')
            console.error(error)
            retornar();
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value
        })
    }

    async function gerarNovaCategoria(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        if (id !== undefined) {
            try {
                await atualizar(`/categorias`, categoria, setCategoria)

                alert('Categoria atualizado com sucesso')

            } catch (error: any) {
                alert('Erro ao atualizar o Categoria')
                console.error(error)
            }

        } else {
            try {
                await cadastrar(`/categorias`, categoria, setCategoria)

                alert('Categoria cadastrada com sucesso')

            } catch (error: any) {
                alert('Erro ao cadastrar a Categoria')
                console.error(error)
            }
        }

        setIsLoading(false)
        retornar();

    }

    function retornar() {
        navigate("/categorias")
    }

    return (
        <div className="container flex flex-col items-center justify-center px-4 pt-6 mx-auto">

            <h1 className="my-8 text-3xl font-bold text-center text-slate-800 md:text-4xl">
                {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
            </h1>

            <form
                className="flex flex-col w-full max-w-md gap-6 p-6 border border-slate-200 rounded-2xl shadow-md bg-white"
                onSubmit={gerarNovaCategoria}
            >

                <div className="pb-2 border-b">
                    <h2 className="text-lg font-semibold text-slate-700">
                        Dados da Categoria
                    </h2>
                </div>

                <div className="flex flex-col gap-2">

                    <label htmlFor="nome" className="text-sm font-medium text-slate-600">
                        Categoria
                    </label>

                    <input
                        type="text"
                        placeholder="Digite o nome da categoria"
                        id="nome"
                        name="nome"
                        className="p-3 text-base transition-all bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent md:text-lg"
                        required
                        value={categoria.nome}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
                    />

                </div>

                <button
                    className="flex items-center justify-center w-full py-3 text-sm font-medium text-white transition-all duration-300 rounded-lg bg-linear-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 md:text-base"
                    type="submit"
                >
                    {isLoading ? (
                        <ClipLoader color="#ffffff" size={22} />
                    ) : (
                        <span>
                            {id === undefined ? 'Cadastrar' : 'Atualizar'}
                        </span>
                    )}
                </button>

            </form>
        </div>
    );
}

export default FormCategoria;