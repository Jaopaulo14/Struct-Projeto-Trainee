import { IUsuario } from "../models/IUsuario";
import { db } from "../prisma/db";

export function UsuarioDb(){

    async function addUsuario(usuario: Pick<IUsuario, "nome" | "email" | "senha">){
        try{
            const criado = await db.orm.public.Usuario.create({
                nome: usuario.nome,
                email: usuario.email,
                senha: usuario.senha
            })
            
        }
        catch (e){
            throw new Error("Não foi possível cadastrar usuário: " + e)
        }
    }

    async function updateUsuario(dados: IUsuario){
        const updatedUsuario = await db.orm.public.Usuario.where((user) => user.id.eq(Number(dados.id))).update({
            nome: dados.nome,
            email: dados.email,
            senha: dados.senha,
        })
        return updatedUsuario
    }

    async function removerUsuario(id: Pick<IUsuario, "id">){
        try{
            const usuarioRemovido = await db.orm.public.Usuario.where((usuario) => usuario.id.eq(Number(id))).delete()
            await db.close()
            if(usuarioRemovido) {
                return usuarioRemovido
            }
        }
        catch(e){
            throw Error("Erro "+  e)
        }
    }

    async function getUsuario(dados: Pick<IUsuario, "email" | "senha">){
        try{
            const resultado = await db.orm.public.Usuario.where({
                email: dados.email,
                senha: dados.senha
            }).first()

            if (resultado == null){
                return null
            }
            const usuario : Omit<IUsuario, "senha"> = {
                id: resultado.id,
                nome: resultado.nome,
                email: resultado.email,
                admin: resultado.admin,
                criadoEm: resultado.criadoEm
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

            return usuariosDb.map((u) => {
                var user : Omit<IUsuario, "senha"> = {
                    id: u.id,
                    nome: u.nome,
                    email: u.email,
                    admin: u.admin,
                    criadoEm: u.criadoEm
                    
                }
                return user
            })
        }
        catch (e) {
            console.log("Error " + e)
        }
    }

    return {addUsuario, getUsuario, getTodosUsuarios, removerUsuario, updateUsuario}

}



