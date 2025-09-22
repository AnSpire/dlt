const SHA256 = require('ethereum-cryptography/sha256').sha256;
const utf8ToBytes = require('ethereum-cryptography/utils').utf8ToBytes;


class Block {
    constructor(data){
        this.data = data;      // упрощаем данные — обычная строка
        this.previousHash = null;
    }

    toHash(){
        const hashBytes = utf8ToBytes(this.data + this.previousHash);
        return SHA256(hashBytes);        // хэш как byte array
    }
}


class Blockchain {
    constructor() {
        // TODO 1: генезис-блок
        const genesisBlock = new Block("Genesis");
        genesisBlock.previousHash = null;   
        this.chain = [genesisBlock];
    }

    addBlock(block){
        // TODO 2: перед добавлением ставим previousHash
        const prevBlock = this.chain[this.chain.length - 1];
        block.previousHash = prevBlock.toHash();
        this.chain.push(block);
    }

    isValid(){
        // TODO 3: проверить всю цепочку
        for (let i = 1; i < this.chain.length; i++) {
            const current = this.chain[i];
            const previous = this.chain[i - 1];
            
            if (Buffer.compare(current.previousHash, previous.toHash()) !== 0) {
                return false;
            }
        }
        return true;
    }
}

module.exports = { Block, Blockchain };
