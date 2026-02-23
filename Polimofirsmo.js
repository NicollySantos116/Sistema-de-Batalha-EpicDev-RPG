class Personagem {
    nome;
    poderDeAtaque;
    #vida;

    constructor(nome, poderDeAtaque) {
        this.nome = nome;
        this.poderDeAtaque = poderDeAtaque;
        this.#vida = 15000;
    }

    receberDano(valor) {
        this.#vida -= valor;

        if (this.#vida < 0) {
            this.#vida = 0;
        }

        return `💥 ${this.nome} recebeu ${valor} de dano!`;
    }

    exibirStatus() {
        if (this.#vida > 0) {
            return `❤️ ${this.nome} está vivo com ${this.#vida} de HP`;
        } else {
            return `☠️ ${this.nome} foi derrotado`;
        }
    }

    atacar(alvo) {
        console.log(`${this.nome} atacou ${alvo.nome}`);
    }
}

class Guerreiro extends Personagem {
    constructor(nome, poderDeAtaque, forcaFisica) {
        super(nome, poderDeAtaque);
        this.forcaFisica = forcaFisica;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.forcaFisica;

        console.log(`🗡️ ${this.nome} desfere um golpe de espada em ${alvo.nome}!`);
        console.log(alvo.receberDano(dano));
    }
}

class Mago extends Personagem {
    constructor(nome, poderDeAtaque, poderMagico) {
        super(nome, poderDeAtaque);
        this.poderMagico = poderMagico;
    }

    atacar(alvo) {
        const dano = this.poderDeAtaque + this.poderMagico * 2;

        console.log(`✨ ${this.nome} lança uma poderosa magia em ${alvo.nome}!`);
        console.log(alvo.receberDano(dano));
    }
}

const guerreiro = new Guerreiro('Ravena', 100, 50);
const mago = new Mago('Merlyn', 80, 60);

guerreiro.atacar(mago);
console.log(mago.exibirStatus());

mago.atacar(guerreiro);
console.log(guerreiro.exibirStatus());
