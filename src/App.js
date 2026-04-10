import { Col } from "antd";
import Searcher from './Components/Searchers'; 
import { connect } from "react-redux"; 
import './App.css';
import 'antd/dist/reset.css';
import PokemonList from "./Components/PokemonList";
import { useEffect } from "react";
import { getpokemon } from "./api";
import { setPokemonsActions } from "./actions/pokemons"; 
function App({ pokemons, setPokemons }) {

  useEffect(() => {
    const fetchpokemons = async () => {
      const pokemonsRes = await getpokemon();
      setPokemons(pokemonsRes);
    };

    fetchpokemons();
  }, [setPokemons]);

  return (
    <div className="App">
      <Col span={4} offset={10}>
        <img 
          src="https://raw.githubusercontent.com/musartedev/curso-redux/27298f5dd3e37caf2a90a7a82580cd2905fcab31/src/statics/logo.svg" 
          alt="Logo"
        />
      </Col>

      <Col span={8} offset={8}>
        <Searcher />
      </Col>

      <PokemonList pokemons={pokemons} />
    </div>
  );
}

const mapStateToProps = (state) => ({
  pokemons: state.pokemons,
});

const mapDispatchToProps = (dispatch) => ({
  setPokemons: (value) => dispatch(setPokemonsActions(value)),
});

export default connect(mapStateToProps, mapDispatchToProps)(App);