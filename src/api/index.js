import axios from "axios";

export const getpokemon = () => {
return axios
.get("https://pokeapi.co/api/v2/pokemon?limit=151")
.then((response) => response.data.results)
.catch((error) => console.log(error));
}