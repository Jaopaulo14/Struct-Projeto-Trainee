"use server"
import { UsuarioDb } from "@/src/db/UsuarioDb";
import React from "react"

export function Test(){
    return (
        <button onClick={() => UsuarioDb().getTodosUsuarios()}>mete na minha xota</button>
    )
}