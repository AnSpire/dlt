class TrieNode {
    constructor(key) {
        this.key = key;
        this.children = {};
        this.isWord = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode(null);
    }

    insert(word) {
        let node = this.root;
        for (let char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode(char);
            }
            node = node.children[char];
        }
        node.isWord = true; // конец слова
    }

    hasNode(word) {
        let node = this.root;
        for (let char of word) {
            if (!node.children[char]) {
                return false;
            }
            node = node.children[char];
        }
        return node.isWord;
    }

    getAllNodes() {
        const result = [];

        function dfs(node, prefix) {
            if (node.isWord) {
                result.push(prefix);
            }
            for (let char in node.children) {
                dfs(node.children[char], prefix + char);
            }
        }

        dfs(this.root, "");
        return result;
    }
}

module.exports = { Trie };
