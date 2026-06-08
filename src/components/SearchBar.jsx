// imports
import { useState } from 'react'

function SearchBar ({ onSearch }) {

    const [barContent, setBarContent] = useState("")

    const avisar = (e) => {
        e.preventDefault()
        
        if (barContent.trim() === "") return

        onSearch(barContent)
    }
    
    return (
        <>
        <div className="container max-w-dvw p-10">
            <div className="bar bg-linear-30 from-blue-400 via-blue-300 to-blue-500 p-3 pl-5 pr-5 rounded-2xl border-2 border-black">
                <form onSubmit={avisar} className="form flex flex-row justify-between">
                    <input value={barContent} onChange={ (e) => {setBarContent(e.target.value)}} className="w-max max-w-dvw" placeholder="Indique la población... Ej: Barcelona"></input>
                    <button className="border-2 border-white p-3 rounded-2xl transition-transform duration-300 hover:scale-105">Buscar</button>
                </form>
            </div>
        </div>
        </>
    )
}

export default SearchBar