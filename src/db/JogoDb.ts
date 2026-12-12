import { IJogo } from "../models/IJogo";
import { db } from "../prisma/db";

export function JogoDb(){

    function addJogo(jogo: IJogo){

    }

    function getJogo(id: Pick<IJogo, "id">){

    }

    function getTodosJogos(){

    }

    return {addJogo, getJogo, getTodosJogos}

}