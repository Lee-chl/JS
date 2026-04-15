function sum(...nums){
    console.log(nums);
}

sum(1,2,3,4,5);

function sum1(n1,n2,...nums){
    console.log(n1);
    console.log(n2);
    console.log(nums);
}
sum1(1,2,3,4,5);