let score = 0;
let current = 0;


const situations = [

{
title:"1. 등교길의 선택",

situation:"아침에 학교에 가려고 나왔는데, 날씨가 선선하고 좋습니다. 걸어서 가기에는 조금 빠듯하고 부모님이 차로 태워다 주실 수 있다고 합니다.",

image:"images/s1_before.jpg",

choices:[
{
text:"🚗 부모님 차를 타고 편하고 빠르게 간다.",
point:-2,
result:"부릉부릉~ 편하긴 했지만, 탄소 배출은 아쉬워요!",
img:"images/s1_c1.jpg"
},
{
text:"🚲 조금 뛰더라도 자전거나 도보로 등교한다.",
point:5,
result:"건강도 챙기고 탄소 배출 ZERO! 상쾌한 아침 공기가 반겨줍니다!",
img:"images/s1_c2.jpg"
}
]

},


{
title:"2. 이동 수업의 시작",

situation:"다음 교시는 미술실에서 하는 이동 수업입니다. 우리 반 교실을 가장 마지막으로 나가게 되었습니다.",

image:"images/s2_before.jpg",

choices:[
{
text:"💡 전등과 냉난방기를 모두 끄고 나간다.",
point:5,
result:"완벽한 마무리! 새어 나갈 뻔한 소중한 에너지를 지켜냈습니다.",
img:"images/s2_c1.jpg"
},
{
text:"🔌 다음 교시에 돌아오니 그냥 나간다.",
point:-3,
result:"빈 교실에서 전등과 에어컨이 계속 에너지를 사용하고 있어요.",
img:"images/s2_c2.jpg"
}
]

},


{
title:"3. 화장실에서 손 씻기",

situation:"체육 수업이 끝나고 화장실에서 손을 깨끗이 씻었습니다. 손에 물기가 가득합니다.",

image:"images/s3_before.jpg",

choices:[
{
text:"🧻 종이 타월을 3~4장 넉넉히 뽑아서 닦는다.",
point:-5,
result:"많은 종이 사용으로 나무와 자원이 낭비됩니다.",
img:"images/s3_c1.jpg"
},
{
text:"🧼 손을 털거나 개인 손수건으로 닦는다.",
point:3,
result:"작은 실천이지만 환경을 지키는 좋은 습관입니다.",
img:"images/s3_c2.jpg"
}
]

},


{
title:"4. 인쇄 실수의 순간",

situation:"수행평가 자료를 인쇄했는데 오타를 발견했습니다. 다시 뽑아야 합니다.",

image:"images/s4_before.jpg",

choices:[
{
text:"🗑️ 잘못 인쇄된 종이를 버리고 새로 뽑는다.",
point:-3,
result:"아직 사용할 수 있는 종이가 쓰레기가 되었습니다.",
img:"images/s4_c1.jpg"
},
{
text:"📝 뒷면을 이면지로 활용한다.",
point:2,
result:"종이의 수명을 늘리는 현명한 선택입니다.",
img:"images/s4_c2.jpg"
}
]

},


{
title:"5. 급식 시간",

situation:"오늘 급식 반찬으로 내가 싫어하는 가지나물이 나왔습니다.",

image:"images/s5_before.jpg",

choices:[
{
text:"🍱 남기더라도 일단 받는다.",
point:-2,
result:"결국 음식물 쓰레기가 될 가능성이 높습니다.",
img:"images/s5_c1.jpg"
},
{
text:"🚫 먹지 않을 반찬은 미리 받지 않는다.",
point:5,
result:"잔반을 줄이는 최고의 선택입니다.",
img:"images/s5_c2.jpg"
}
]

},


{
title:"6. 남은 급식 처리",

situation:"고기 반찬을 너무 많이 받아 조금 남았습니다. 배는 많이 찬 상태입니다.",

image:"images/s6_before.jpg",

choices:[
{
text:"😋 아까우니 다 먹는다.",
point:6,
result:"음식물 쓰레기는 줄였지만 다음엔 적당히 받는 것이 좋아요.",
img:"images/s6_c1.jpg"
},
{
text:"🤢 잔반통에 버린다.",
point:-4,
result:"버려진 음식물이 환경 부담을 증가시킵니다.",
img:"images/s6_c2.jpg"
}
]

},


{
title:"7. 다 쓴 필기구",

situation:"최애 볼펜의 잉크가 다 떨어졌습니다. 펜 자체는 멀쩡합니다.",

image:"images/s7_before.jpg",

choices:[
{
text:"🖊️ 새 볼펜을 구매한다.",
point:-2,
result:"사용 가능한 물건이 버려졌습니다.",
img:"images/s7_c1.jpg"
},
{
text:"♻️ 리필 심만 교체한다.",
point:6,
result:"쓰레기를 줄이고 물건을 오래 사용하는 좋은 선택입니다.",
img:"images/s7_c2.jpg"
}
]

},


{
title:"8. 교실 분리수거함 앞",

situation:"다 마신 팩음료 안에 찌꺼기가 조금 남아 있습니다.",

image:"images/s8_before.jpg",

choices:[
{
text:"📦 그냥 종이류에 버린다.",
point:-3,
result:"오염된 팩은 재활용이 어려워집니다.",
img:"images/s8_c1.jpg"
},
{
text:"✨ 씻고 말려 음료 팩 수거함에 넣는다.",
point:3,
result:"깨끗한 분리배출로 새로운 자원이 됩니다.",
img:"images/s8_c2.jpg"
}
]

},


{
title:"9. 친구의 쓰레기 투기 목격",

situation:"친구가 젤리 봉지를 복도 구석에 버리는 것을 보았습니다.",

image:"images/s9_before.jpg",

choices:[
{
text:"🫣 못 본 척 지나간다.",
point:-1,
result:"잘못된 행동을 방치하고 말았습니다.",
img:"images/s9_c1.jpg"
},
{
text:"🧹 내가 대신 주워서 버린다.",
point:5,
result:"깨끗한 학교를 만드는 멋진 행동입니다.",
img:"images/s9_c2.jpg"
}
]

}

];



function startGame(){

score=0;
current=0;

showSituation();

}



function showSituation(){

document.getElementById("score").innerHTML=
"환경 점수 : "+score+"점";


document.getElementById("round").innerHTML=
(current+1)+"/9 라운드";


let data=situations[current];


document.getElementById("game-image").src=data.image;

document.getElementById("title").innerHTML=data.title;

document.getElementById("situation").innerHTML=data.situation;


let box=document.getElementById("choices");

box.innerHTML="";


data.choices.forEach((choice)=>{


let button=document.createElement("button");

button.innerHTML=choice.text;


button.onclick=function(){

selectChoice(choice);

};


box.appendChild(button);


});

}



function selectChoice(choice){


score += choice.point;


document.getElementById("score").innerHTML=
"환경 점수 : "+score+"점";


document.getElementById("game-image").src=
choice.img;


document.getElementById("situation").innerHTML=
choice.result;


document.getElementById("choices").innerHTML=
"<button onclick='next()'>다음 ▶</button>";

}



function next(){


current++;


if(current < situations.length){

showSituation();

}

else{

endGame();

}


}



function endGame(){


let grade="";
let message="";


if(score>=33){

grade="🌲 지구를 구한 초록 수호천사";

message="최고의 에코 플레이어! 당신의 선택으로 학교가 더 친환경적으로 변했습니다.";

}

else if(score>=15){

grade="🌱 든든한 초록 새싹";

message="환경을 생각하는 좋은 습관을 가진 학생입니다.";

}

else if(score>=0){

grade="🔍 관심이 필요한 묘목";

message="작은 행동부터 바꾸면 더 좋은 환경을 만들 수 있습니다.";

}

else{

grade="🌋 환경파괴의 주범";

message="아쉬운 선택이 있었지만 내일부터 다시 변화할 수 있습니다.";

}



document.getElementById("game-image").src="images/start.jpg";


document.getElementById("title").innerHTML=grade;


document.getElementById("situation").innerHTML=
"최종 점수 : "+score+"점<br><br>"+message+
"<br><br>최고 점수 : 40점<br>최저 점수 : -25점";


document.getElementById("round").innerHTML="게임 종료";


document.getElementById("choices").innerHTML=
"<button onclick='startGame()'>다시 하기 🔄</button>";


}