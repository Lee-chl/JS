for(let i =0 ;i<5; i++){
    console.log(i);
}

for(let z=0;z<5;z++){
    for(let j=0;j<5;j++){
        console.log(z,j);
    }
}

for(let q=5; q>0;q--){
    console.log(q);
}

for(i = 0; i<10;i++){
    if(i === 2){
        break;
    }
    console.log(`${i} was exected!`);
}

for(i = 0; i<10;i++){
    if(i ===2){
        continue;
    }
    console.log(`${i} was executed!`);
}