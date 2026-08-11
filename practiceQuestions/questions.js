//Q.1 MAP LETTERS IN A STRING
let obj = {};
function check(word){
    for(let i = 0; i < word.length; i++){
        if(obj[word[i]] !== undefined){
            obj[word[i]].push(i);
        }
        else{
            obj[word[i]] = [i];
        }
    }
    return obj;
}

const word = check("findfindfind");
console.log(word);
