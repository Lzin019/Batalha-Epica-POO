class Personagem {
    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.pontosDeVida = 200;
    }

    receberDano(valor) {
        this.pontosDeVida -= valor;

        if (this.pontosDeVida < 0) {
            this.pontosDeVida = 0;
        }

        return `${this.nome} sofreu ${valor} de dano. Vida atual: ${this.pontosDeVida}`;
    }
}

const arqueiro = new Personagem('Sr.AURA', 21);

console.log(arqueiro);
console.log(arqueiro.receberDano(30));
console.log(`Vida restante: ${arqueiro.pontosDeVida}`);

console.log('------');

console.log(arqueiro.receberDano(80));
console.log(`Vida restante: ${arqueiro.pontosDeVida}`);
