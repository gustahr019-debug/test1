import "./Cartao.css"

export default function Cartao(){

    return(
        <div className="card">
            {/* icone */}
            <img src="https://tse4.mm.bing.net/th/id/OIP.-kATV58E7lwnSENde6H9YQHaJC" width={"30px"} height={"30px"}/>
            {/* titulo */}
            <span>Campeonatos Diversos</span>
            {/* descricao */}
            <p>Futebol, vôlei, basquete e muito mais. Encontre o campeonato perfeito para você.</p>
        </div>
    )
}