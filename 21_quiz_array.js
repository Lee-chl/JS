const list = ['슈가','차은우','박서준','이도현','제이홉','주우재','지민']
const bts = ['RM','진','슈가','제이홉','지민','뷔','정국'];

const list_bts = [];

for(let bts_member of bts){

    if(list.includes(bts_member)){
        list_bts.push(bts_member);
    }
}

const result = [];

for (const name of list){
    if(bts.includes(name)){
        result.push(name)
    }
}

console.log(list_bts);
console.log(list_bts.join(', '));

console.log(result);
console.log(result.join(', '));


const res = list.filter((name) =>{
    return bts.includes(name);}).join(', ');
console.log(res);

