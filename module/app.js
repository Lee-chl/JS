import { add, multiply } from "./math.js";
import greet from "./greet.js";
import getUserName , {age} from './user.js';

console.log(add(2, 3)); // 5
console.log(multiply(2, 3)); // 6
console.log(greet('로키'));
console.log(getUserName()); // 그레이스
console.log(age); // 20
