import { ICompra } from "../models/ICompra";
import { db } from "../prisma/db";

export function CompraCrud(){

    async function addCompra(compra: Omit<ICompra, "finalizada">){
        try{
            const criado = await db.orm.public.Compra.create({
                idComprador: compra.idUsuario,
                idJogo: compra.idJogo
            })
            return criado 
        }
        catch (e){
            throw new Error("Não foi possível adicionar Compra: " + e)
        }
    }

    async function finalizarCompra(compra: Omit<ICompra, "finalizada">){
        const jogoComprado = await db.orm.public.Compra.where({
            idComprador: compra.idUsuario,
            idJogo: compra.idJogo
        }).update({
            finalizada: true
        })
        return jogoComprado
    }

    async function cancelarCompra(compra: Omit<ICompra, "finalizada">){
        try{
            const compraCancelada = await db.orm.public.Compra.where({
            idComprador: compra.idUsuario,
            idJogo: compra.idJogo
        }).delete()
            if(compraCancelada) {
                return compraCancelada
            }
        }
        catch(e){
            throw Error("Erro ao remover item:  "+  e)
        }
    }

    async function getCompra(dados: Omit<ICompra, "finalizada">){
        try{
            const resultado = await db.orm.public.Compra.where({
            idComprador: dados.idUsuario,
            idJogo: dados.idJogo
        }).first()

            if (resultado == null){
                return null
            }
            let compra : ICompra = {
                idUsuario: resultado.idComprador,
                idJogo: resultado.idJogo,
                finalizada: resultado.finalizada,
            }
            return compra
        }
        catch(e) {
            throw new Error("Não foi encontrar a compra: " + e)
        }
    }

    async function getCompras(idUsuario: string, finalizadas: boolean = false){
        try {
            const compras = await db.orm.public.Compra.where((compra) => compra.idComprador.eq(idUsuario) && compra.finalizada.eq(finalizadas)).all();

            return compras.map((c) => {
                var compra : ICompra = {
                    idUsuario: c.idComprador,
                    idJogo: c.idJogo,
                    finalizada: c.finalizada
                }
                return compra
            })
        }
        catch (e) {
            console.log("Error " + e)
        }
    }

    return {addCompra, getCompra, getCompras, cancelarCompra, finalizarCompra}

}



