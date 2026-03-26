export interface ILivro {
    isbn: number;
    titulo: string;
    categoria: ICategoria [];
}       

export interface ICategoria {
    nome: string;
}