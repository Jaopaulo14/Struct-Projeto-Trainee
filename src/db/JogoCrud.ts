import { IJogo } from "../models/IJogo";
import { db } from "../prisma/db";

export function JogoCrud(){

    async function addJogo(jogo: Omit<IJogo, "id">){
        try{
            const criado = await db.orm.public.Jogo.create({
                titulo: jogo.titulo,
                descricao: jogo.descricao,
                imagemLink: jogo.imagemLink,
                categorias: jogo.categorias,
                preco: jogo.preco
            })
            return criado 
        }
        catch (e){
            throw new Error("Não foi possível cadastrar usuário: " + e)
        }
    }

    async function updateJogo(dados: IJogo){
        const updatedJogo = await db.orm.public.Jogo.where((jogo) => jogo.id.eq(Number(dados.id))).update({
            titulo: dados.titulo,
            descricao: dados.descricao,
            imagemLink: dados.imagemLink,
            categorias: dados.categorias,
            preco: dados.preco
        })
        return updatedJogo
    }

    async function removerJogo(id: Pick<IJogo, "id">){
        try{
            const jogoRemovido = await db.orm.public.Usuario.where((usuario) => usuario.id.eq(Number(id))).delete()
            await db.close()
            if(jogoRemovido) {
                return jogoRemovido
            }
        }
        catch(e){
            throw Error("Erro ao remover item:  "+  e)
        }
    }

    async function getJogo(idJogo: Pick<IJogo, "id">){
        try{
            const resultado = await db.orm.public.Jogo.where({
                id: Number(idJogo)
            }).first()

            if (resultado == null){
                return null
            }
            let jogo : IJogo = {
                id: resultado.id,
                titulo: resultado.titulo,
                descricao: resultado.descricao,
                imagemLink: resultado.imagemLink,
                categorias: resultado.categorias as string[],
                preco: resultado.preco
            }
            return jogo
        }
        catch(e) {
            throw new Error("Não foi encontrar jogo: " + e)
        }
    }

    async function getJogos(){
        try {
            const usuariosDb = await db.orm.public.Jogo.all();

            return usuariosDb.map((j) => {
                var jogo : IJogo = {
                id: j.id,
                titulo: j.titulo,
                descricao: j.descricao,
                imagemLink: j.imagemLink,
                categorias: j.categorias as string[],
                preco: j.preco
                }
                return jogo
            })
        }
        catch (e) {
            console.log("Error " + e)
        }
    }

    return {addJogo, getJogo, getJogos, removerJogo, updateJogo}

}



