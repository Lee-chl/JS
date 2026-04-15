let day = 0;
let weekDay;

switch(day){
    case 0:
        weekDay='일';
        break;
    case 1:
        weekDay='월';
        break;
    case 2:
        weekDay='화';
        break;
    case 3:
        weekDay='수';
        break;
    case 4:
        weekDay = '목';
        break;
    case 5:
        weekDay = '금';
        break;
    case 6:
        weekDay = '토';
        break;
    default:
        weekDay='없는 ';
}
console.log(`${weekDay}요일 입니다.`);