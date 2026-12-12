import { IUsuario } from "../models/IUsuario";
import { db } from "../prisma/db";

export function UsuarioDb(){

    async function addUsuario(usuario: Pick<IUsuario, "nome" | "email" | "senha">){
        try{
            const criado = await db.orm.public.Usuario.create({
                name: usuario.nome,
                email: usuario.email,
                senha: usuario.senha
            })
            await db.close
            
        }
        catch (e){
            throw new Error("Não foi possível cadastrar usuário: " + e)
        }
    }

    async function updateUsuario(){

    }

    async function removerUsuario(){
        
    }

    async function getUsuario(dados: Pick<IUsuario, "email" | "senha">){
        try{
            const resultado = await db.orm.public.Usuario.where({
                email: dados.email,
                senha: dados.senha
            }).first()
            await db.close()
            if (resultado == null){
                return null
            }
            const usuario : Omit<IUsuario, "senha"> = {
                id: resultado.id,
                nome: resultado.name,
                email: resultado.email,
                criadoEm: resultado.createdAt
            }
            return usuario
        }
        catch(e) {
            throw new Error("Não foi encontrar usuário no momento: " + e)
        }
    }

    async function getTodosUsuarios(){
        try {
            const usuariosDb = await db.orm.public.Usuario.all();
            await db.close()
            return usuariosDb.map((u) => {
                var user : Omit<IUsuario, "senha"> = {
                    id: u.id,
                    nome: u.name,
                    email: u.email,
                    criadoEm: u.createdAt
                }
                return user
            })
        }
        catch (e) {
            console.log("Error " + e)
        }
    }

    return {addUsuario, getUsuario, getTodosUsuarios}

}

