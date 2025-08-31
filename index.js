let turn ='x';
let title=document.querySelector('.xo');
let sequres=[]
function end(num1,num2,num3){
title.innerHTML=`${sequres[num1]} is winner `
document.getElementById('item'+num1).style.backgroundColor='#000'
document.getElementById('item'+num2).style.backgroundColor='#000'
document.getElementById('item'+num3).style.backgroundColor='#000'
setInterval(function(){title.innerHTML+='.'},1000)
setTimeout(function(){location.reload()},4000)

}
function winner(){
for (let i=1;i<10;i++){
sequres[i]=document.getElementById('item'+i).innerHTML;

}
if(sequres[1]==sequres[2]&&sequres[2]==sequres[3]&&sequres[1] !=''){
    end(1,2,3);
        

}else if(sequres[1]==sequres[4]&&sequres[4]==sequres[7]&&sequres[1] !=''){
 end(1,4,7);
}
else if(sequres[1]==sequres[5]&&sequres[5]==sequres[9]&&sequres[1] !=''){
     end(1,5,9);
}
else if(sequres[2]==sequres[5]&&sequres[5]==sequres[8]&&sequres[2] !=''){
      end(2,5,8);
}
else if(sequres[3]==sequres[6]&&sequres[6]==sequres[9]&&sequres[3] !=''){
      end(3,6,9);
}
else if(sequres[4]==sequres[5]&&sequres[5]==sequres[6]&&sequres[4] !=''){
      end(4,5,6);
}
else if(sequres[7]==sequres[8]&&sequres[8]==sequres[9]&&sequres[7] !=''){
      end(7,8,9);
}
else if(sequres[3]==sequres[5]&&sequres[5]==sequres[7]&&sequres[3] !=''){
  end(3,5,7);
}else if (sequres[1]!=''&&sequres[2]!=''&&sequres[3]!=''&&sequres[4]!=''&&sequres[5]!=''&&sequres[6]!=''&&sequres[7]!=''&&sequres[8]!=''&&sequres[9]!='')(
     title.innerHTML=' the result is draw ' ,
     setInterval(function(){title.innerHTML+='.'},1000),
     setTimeout(function(){location.reload()},4000)
)

}
function game(id){
   
let item=document.getElementById(id);
if(turn==='x'&& item.innerHTML==''){
    item.innerHTML='X'
    turn='o'
    title.innerHTML='Its O turn'
}else{
   item.innerHTML='O' 
    turn='x'
    title.innerHTML='Its x turn'
}
 winner();
}