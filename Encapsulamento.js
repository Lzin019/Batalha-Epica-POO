class Personagem {
    #vida;

    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.#vida = 100;
    }

    receberDano(valor) {
        if (valor > 0) {
            this.#vida -= valor;

            if (this.#vida < 0) {
                this.#vida = 0;
            }
        }
    }

    exibirStatus() {
        const status = this.#vida > 0 ? 'Vivo' : 'Morto';
        return `${this.nome} está ${status} | Vida restante: ${this.#vida}`;
    }
}

const meuPersonagem = new Personagem('SR.AURA', 67);

console.log(meuPersonagem);
console.log(meuPersonagem.exibirStatus());

console.log('------');

meuPersonagem.receberDano(40);
console.log(meuPersonagem.exibirStatus());

console.log('------');

meuPersonagem.receberDano(100);
console.log(meuPersonagem.exibirStatus());
