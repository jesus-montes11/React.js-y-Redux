import { StarOutlined } from "@ant-design/icons";
import { Card } from "antd";
const { Meta } = Card;
const PokemonCard = ({pokemon}) => {
  return (
    <Card 
    title={pokemon?.name}
    cover={<img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/132.png" alt={name}/>}
    extra={<StarOutlined/>}
    >
        <Meta description="Pokemon tipo fuego y magico"/>
    </Card>
  );
}
export default PokemonCard;