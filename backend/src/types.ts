// Criamos uma tipagem para o objeto de resposta padrão da nossa API.
// O uso de Generics (<T>) torna a interface reutilizável para qualquer tipo de dado.

export interface IResponse<T> {
    data: {
        infos: T
    }
    error: boolean
}