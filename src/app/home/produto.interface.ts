export interface IProduto {
    id: string;
    titulo: string;
    categoria: ICategoria [];
}       

export interface ICategoria {
    nome: string;
}