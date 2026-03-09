//code c'est un code réutilisable, on peut l'importer dans d'autres fichiers, on peut aussi exporter des fonctions, des objets, etc. pour les rendre accessibles dans d'autres fichiers.
export function hello(name) {
    return `Hello, ${name}!`;
}
export function add(a, b , helloclback) {
    helloclback();
    return a + b;
}
export const sayhello = (name ) => {
    return `Hello, ${name}!`;
}
// module.exports = {
//     hello,
//     add,
//     sayhello
// };
// export {hello, add}; mais il faut ajouter "type": "module" dans le package.json et faire import {hello, add} from './module1.js' dans le fichier index.js pour importer les fonctions.