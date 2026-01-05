let player="x";
let arr=Array(9).fill(null);

function check(){
    if((arr[0]!==null &&arr[0]==arr[1] && arr[1]==arr[2])||
    (arr[3]!==null && arr[3]==arr[4] && arr[4]==arr[5])||
    (arr[6]!==null && arr[6]==arr[7] && arr[7]==arr[8])||
    (arr[0]!==null && arr[0]==arr[4] && arr[4]==arr[8])||
    (arr[2]!==null && arr[2]==arr[4] && arr[4]==arr[6])||
    (arr[0]!==null && arr[0]==arr[3] && arr[3]==arr[6])||
    (arr[1]!==null && arr[1]==arr[4] && arr[4]==arr[7])||
    (arr[2]!==null && arr[2]==arr[5] && arr[5]==arr[8])
){
    arr=Array(9).fill(null);
    alert('win: '+player);
}
if(
    (arr[0]!==null)&&
    (arr[1]!==null)&&
    (arr[2]!==null)&&
    (arr[3]!==null)&&
    (arr[4]!==null)&&
    (arr[5]!==null)&&
    (arr[6]!==null)&&
    (arr[7]!==null)&&
    (arr[8]!==null)
){
    arr=Array(9).fill(null);
    alert('Draw!!!!');
}
}
function clicked(el){
    const id=Number(el.id);
    if(arr[id] !=null) return;
    arr[id]=player;
    el.innerText = player;
    check();
    player =player==="x"?"o":"x";
}