import "./Rodape.css";

export default function Rodape({ texto = "Exemplo de rodapé", children }) {
  return (
    <footer className="rodape">
      {children || <p className="rodape-texto">{texto}</p>}
    </footer>
  );
}
