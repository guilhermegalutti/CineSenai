import { useEffect, useState } from "react";
import "./Home.css";
import { FilmeCard } from "../components/FilmeCard";
import {api} from "../services/api";

const GENERO_LABELS = {
  ACAO: "Ação",
  COMEDIA: "Comédia",
  DRAMA: "Drama",
  TERROR: "Terror",
  ROMANCE: "Romance",
  FICCAO_CIENTIFICA: "Ficção Científica",
  ANIMACAO: "Animação",
  DOCUMENTARIO: "Documentário",
  SUSPENSE: "Suspense",
  DORAMA: "Dorama",
  ESPORTE: "Esporte",
  CULT: "Cult",
  AVENTURA: "Aventura",
  MUSICAL: "Musical",
};


export const Home = () => {

// 3 variaveis no estado
// Nome, Funcao para Alterar, Valor Inicial
const [filmes, setfilmes] = useState([]);

const carregarFilmes = async () => {
  setLoading(true);
  setErro('');

  // try (Tentar) / catch (Pegar)
  try {

    const data = await api.filmes.listar();
    setfilmes(data)

  } catch (Err) {
    setErro('Erro ao carregar catálogo de filmes.')
  }
  // Executa no caso try e no caso catch
  finally {
    setLoading(false)
  }
};

// Ao carregar a pagina carregue os filmes
// Função (Diz o que fazer)
// Array de Dependencias
useEffect(
  () => {carregarFilmes()},
  []
);

// loading, erro
const [loading, setLoading] = useState(true);
const [erro, setErro] = useState('');



  const [search, setSearch] = useState("");
   const [selectedGenre, setSelectGenre] = useState("");
   const [activeIndex, setActiveIndex] = useState(0);

   

   
   const featuredMovies = filmes.slice(0, 5);
   const featuredMovie = featuredMovies[activeIndex] 

  const filteredFilmes = filmes.filter((filme) => {
    const matchesSearch =
      filme.titulo.toLocaleLowerCase().includes(search.toLowerCase()) ||
      (filme.descricao &&
        filme.descricao.toLowerCase().includes(search.toLowerCase()));

        const matchesGenre = selectedGenre === "" || filme.genero === selectedGenre;

        return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">

    {featuredMovie && (
      <div
       className="featured-banner"
       key={featuredMovie.id}
       style={{backgroundImage: featuredMovie.urlPoster ? `url(${featuredMovie.urlPoster})`
      : 'none'}}
      >
        <div className="featured-content">
          <span className="badge badge-primary featured-badge">Em Destaque</span>
          <h1 className="featured-title">{featuredMovie.titulo}</h1>
          <p className="featured-desc">
            {featuredMovie.descricao
               ? featuredMovie.descricao.substring(0, 180) + ".."
               : "Sem descrição disponínel."
            }
          </p> 
          <div className="featured-actions">
            <span className="featured-meta">
              <strong>Duração: </strong>{featuredMovie.duracaoMinutos} min
            </span>

            <span className="badge badge-success">
              {GENERO_LABELS [featuredMovie.genero] || featuredMovie.genero}
            </span>
              <a href={`/sessoes?filmeId=${featuredMovie.id}`}className="btn btn-primary featured-cta">Ver Sessões</a>
          </div>
        </div>

        {featuredMovies.length > 1 && (
          <div className="featured-dots">
            {featuredMovies.map((filme, index) => (
              <button 
                key={filme.id}
                type="button"
                className={'featured-dot' + (index === activeIndex ? 'featured-dot--active' : '')}
                aria-label={`Mostrar destaque ${filme.titulo}`}
                onClick={() => setActiveIndex(index)}
              />
              
            ))}
          </div>
        )}
      </div>
    )}
    
      <div className="page-header catalog-header">
        <h2 className="catalog-title">Nosso Cátalogo</h2>

        <div className="catalog-filters">
        <div className="filter-search">
        <input type="text" 
          className="form-control"
          placeholder="Pesquisar filmes por titulo ou descrição..."
          value={search}
          onChange={(e) => setSearch(e.target.value)} 
        />
        </div>

        <div className="filter-genre">
         <select 
         className="form-control"
         value={selectedGenre}
         onChange={(e) => setSelectGenre(e.target.value)}
         >
           <option value="">Todos os Gêneros</option>
           {Object.entries(GENERO_LABELS).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
           ))}
         </select>

             {(search !== ""|| selectedGenre !== "") && (
              <button className="btn btn-secondary" onClick={() => {setSearch(""); setSelectGenre("");
              }}>
                limpar 

              </button>
             )} 
        </div>

        </div>
      </div>

      {/* <div className="movie-grid">
         {filmes.map((filme) => (
          <FilmeCard 
          key={filme.id}
          titulo={filme.titulo}
          genero={GENERO_LABELS[filme.genero] || filme.genero} 
          duracaoMinutos={filme.duracaoMinutos}
          urlPoster={filme.urlPoster}
          descricao={filme.descricao}
          
          />
         ))}
        </div>         */}
      <p>
        {filmes.length} {filmes.length === 1 ? "filme" : "filmes"} em cartaz.
      </p>

      {
      loading ? (
        <div className="home-loading">Carregando filmes...</div>
      )
      : erro ? (
            <div className="glass home-empty">
          <h3 className="home-empty-title">Ops!</h3>
          <p className="home-empty-text">{erro}</p>
          <button className="btn btn-primary" onClick={carregarFilmes}>Tentar de novo</button>
        </div>
      )
      : filteredFilmes.length > 0 ? (
        <div className="movie-grid">
          {filteredFilmes.map((filme) => (
            <FilmeCard
              key={filme.id}
              id={filme.id}
              titulo={filme.titulo}
              genero={GENERO_LABELS[filme.genero] || filme.genero}
              duracaoMinutos={filme.duracaoMinutos}
              urlPoster={filme.urlPoster}
              descricao={filme.descricao}
            />
          ))}
        </div>
      ) : (
        <div className="glass home-empty">
          <svg
            className="home-empty-icon"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
          <h3 className="home-empty-title">Nenhum filme encontrado</h3>
          <p className="home-empty-text">
            Tente alterar os termos da busca ou selecionar outro gênero.
          </p>
        </div>
      )}
    </div>
  );
};
