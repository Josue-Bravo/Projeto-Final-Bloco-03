
function Home() {
	return (
		<>
			<div className="bg-blue-500 flex justify-center h-[50vh] md:h-[70vh]">
			<div className="container grid grid-cols-1 md:grid-cols-2 text-white">
				<div className="flex flex-col gap-0 md:gap-1 items-center justify-center py-0 md:py-1">
					<h2 className="text-3xl mt-2 md:text-5xl font-bold text-center">
						Bem vindo!
					</h2>
					<p className="text-lg md:text-xl text-center">
						Aqui você encontra os melhores remédios para suas dores!
					</p>

					<div className="flex justify-around gap-4 w-full">
						<div className="hidden w-full md:flex md:justify-center md:items-center md:py-8">
							<div className='rounded text-white 
                              border-white border-solid border-2 py-2 px-4'>
                Novo Produto
							</div>
						</div>
					</div>
				</div>

				<div className="flex justify-center items-center w-full">
					<img
						src="https://ik.imagekit.io/ImagensGen/home.png"
						alt="Imagem Página Home"
						className="w-full md:w-full mx-auto h-52 md:h-80 lg:h-100 object-contain filter: "
					/>
				</div>
			</div>
		</div>
		</>
	)
}

export default Home