import { ShoppingCartIcon, UserIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import SearchForm from "./SearchForm";

function Navbar() {

    return (
        <>
            <div className='w-full flex justify-center py-4 text-white bg-blue-700 border-b-2 border-blue-400/30 md:py-2'>

                <div className="container flex items-center justify-center md:justify-between mx-auto px-6 mt-2 text-lg">

                    <Link to='/home' className="flex items-center gap-4">
                        <img
                            src="https://ik.imagekit.io/ImagensGen/839015.png"
                            alt="Logo"
                            className='w-20 md:w-20 invert'
                        />
                        <h2 className="text-3xl font-bold">Farmacia TOP</h2>
                    </Link>

                    <div className="relative flex items-center justify-center w-2/5 pl-2 pr-2 text-black max-lg:hidden">
                        <SearchForm />
                    </div>

                    <div className='items-center hidden gap-4 py-4 text-nowrap md:flex'>
                        Produtos
                        <Link to='/categorias' className='hover:underline'>Categorias</Link>
                        <Link to='/cadcategoria' className='hover:underline'>Cadastrar Categoria</Link>
                        <UserIcon size={32} weight='bold' />
                        <ShoppingCartIcon size={32} weight='bold' />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar