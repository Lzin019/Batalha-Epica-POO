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

    atacar(alvo) {
        console.log(`${this.nome} atacou ${alvo.nome}`);
    }
}

class Arqueiro extends Personagem {
    constructor(nome, poderDeAtaque, forcaFisica) {
        super(nome, poderDeAtaque);
        this.forcaFisica = forcaFisica;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.forcaFisica;
        console.log(` ${this.nome} Deu um ataque veloz de espada em ${alvo.nome}!`);
        alvo.receberDano(dano);
    }
}

class Mago extends Personagem {
    constructor(nome, poderDeAtaque, poderMagico) {
        super(nome, poderDeAtaque);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.poderMagico * 2;
        console.log(` ${this.nome} Jogou um feitiço negro em ${alvo.nome}!`);
        alvo.receberDano(dano);
    }
}

const arqueiro = new Arqueiro('SR.AURA', 25, 15);
const mago = new Mago('Fernando', 16, 10);

arqueiro.atacar(mago);
console.log(mago.exibirStatus());

console.log('-----------');

mago.atacar(arqueiro);
console.log(arqueiro.exibirStatus());
