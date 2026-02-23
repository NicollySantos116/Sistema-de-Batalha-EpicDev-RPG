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

        return `O personagem ${this.nome} recebeu ${valor} de dano!`;
    }

    exibirStatus() {
        if (this.#vida > 0) {
            return `${this.nome} está vivo com ${this.#vida} de HP ❤️`;
        } else {
            return `${this.nome} foi derrotado ☠️`;
        }
    }
}

class Guerreiro extends Personagem {
    constructor(nome, poderDeAtaque, forcaFisica) {
        super(nome, poderDeAtaque);
        this.forcaFisica = forcaFisica;
    }

    mensagemGuerreiro() {
        return `O ${this.nome} tem ${this.poderDeAtaque} de poder de ataque e possui ${this.forcaFisica} de força física 💪`;
    }
}


class Mago extends Personagem {
    constructor(nome, poderDeAtaque, poderMagico) {
        super(nome, poderDeAtaque);
        this.poderMagico = poderMagico;
    }

    mensagemMago() {
        return `O ${this.nome} tem ${this.poderDeAtaque} de poder de ataque e possui ${this.poderMagico} de poder mágico 🧪`;
    }
}


const meuPersonagem = new Guerreiro('July', 65, 120);

console.log(meuPersonagem.mensagemGuerreiro());
console.log(meuPersonagem.receberDano(5000));
console.log(meuPersonagem.exibirStatus());
