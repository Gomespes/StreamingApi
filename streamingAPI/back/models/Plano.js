import banco from "../Banco.js";
import { DataTypes } from "sequelize";

const Plano = banco.define('plano', {
  idplano: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true
  },
  nome: DataTypes.STRING,
  valor: DataTypes.FLOAT,
  duracaomeses: DataTypes.INTEGER
});

export default Plano;