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
        const status = this.#vida > 0 ? 'Vivo' : 'Derrotado';
        return `${this.nome} está ${status} | Vida restante: ${this.#vida}`;
    }
}

class Arqueiro extends Personagem {
    constructor(nome, poderDeAtaque, forcaFisica) {
        super(nome, poderDeAtaque);
        this.forcaFisica = forcaFisica;
    }
}

class Mago extends Personagem {
    constructor(nome, poderDeAtaque, poderMagico) {
        super(nome, poderDeAtaque);
        this.poderMagico = poderMagico;
    }
}

const arqueiro = new Arqueiro('SR.AURA', 40, 25);
const mago = new Mago('Fernando', 10, 18);

console.log(arqueiro);
console.log(arqueiro.exibirStatus());

console.log('------');

console.log(mago);
console.log(mago.exibirStatus());
