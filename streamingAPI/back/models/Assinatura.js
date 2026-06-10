import banco from "../Banco.js";
import { DataTypes } from "sequelize";

const Assinatura = banco.define('assinatura', {
  idassinatura: {
    type: DataTypes.BIGINT,
    primaryKey: true,
    autoIncrement: true
  },
  nomecliente: DataTypes.STRING,
  datainicio: DataTypes.DATE,
  datafim: DataTypes.DATE,
  status: DataTypes.STRING,
  idplano: DataTypes.BIGINT
});

export default Assinatura;