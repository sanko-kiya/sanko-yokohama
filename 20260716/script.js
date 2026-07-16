/*
let a = "こんにちは";
const b = "三幸学園";
function hello(a,b){
    console.log(a+b);
}
hello("こんばんは","東京大学");
let d = [1,5,9,3,6];
let e = {
    "title": "三幸学園の本",
    "price": 2900    
}
*/

const bt = document.querySelector('.bt');
const boxZ = document.querySelector('.boxZ');

bt.addEventListener('click', function(){
    /*
    classList.add()でクラス名を追加
    boxZ.classList.add('ac');
    classList.remove()でクラス名を削除
    boxZ.classList.remove('ac');
    calssList.toggle()クラス名を追加したり、削除したりできる
    */
    boxZ.classList.toggle('ac');
})

