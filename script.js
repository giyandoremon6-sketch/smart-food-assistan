function addFood(){

var food=document.getElementById("food").value;
var qty=document.getElementById("qty").value;
var time=document.getElementById("time").value;

if(food==="" || qty===""){
alert("Enter food details");
return;
}

var list=document.getElementById("foodList");

var item=document.createElement("li");

item.innerText=food+" - "+qty+" (expires in "+time+")";

list.appendChild(item);

document.getElementById("food").value="";
document.getElementById("qty").value="";
}


let nutritionChart;

function showNutrition(){

var food=document.getElementById("foodItem").value;

var calories=0;
var protein=0;
var carbs=0;
var fats=0;

if(food=="rice"){
calories=130;
protein=2.7;
carbs=28;
fats=0.5;
}

else if(food=="banana"){
calories=110;
protein=1;
carbs=27;
fats=0.3;
}

else if(food=="apple"){
calories=95;
protein=0.5;
carbs=25;
fats=0.2;
}

else if(food=="potato"){
calories=150;
protein=3;
carbs=30;
fats=0.1;
}

else if(food=="dal"){
calories=116;
protein=8;
carbs=20;
fats=0.7;
}

else if(food=="paneer"){
calories=321;
protein=18;
carbs=1;
fats=25;
}

else if(food=="soyabean"){
calories=297;
protein=28.6;
carbs=17;
fats=20;
}

else if(food=="milk"){
calories=150;
protein=8;
carbs=12;
fats=1;
}

else if(food=="egg"){
calories=75;
protein=6.8;
carbs=0.6;
fats=11;
}

document.getElementById("nutritionResult").innerText=
"Calories: "+calories+" kcal | Protein: "+protein+" g | Carbs: "+carbs+" g | fats: "+fats+" g";


var ctx=document.getElementById("nutritionChart").getContext("2d");

if(nutritionChart){
nutritionChart.destroy();
}

nutritionChart=new Chart(ctx,{
type:"bar",
data:{
labels:["Calories","Protein","Carbs","fats"],
datasets:[{
label:"Nutrition Value",
data:[calories,protein,carbs,fats]
}]
}
});

}


function findFood(){

let product=document.getElementById("productName").value.toLowerCase();

let price="";
let recipes=[];

if(product=="potato"){

price="₹40 per kg";

recipes=[
{name:"Aloo Paratha",img:"https://i.ytimg.com/vi/3rkXplTcAOA/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLA3BM4CTpDfbe7QkBOZ57UiSiu2uQ",video:"https://youtu.be/9veUXkyqme0?si=clDtMk8U4QY48Rlb"},
{name:"French Fries",img:"https://images.unsplash.com/photo-1541592106381-b31e9677c0e5",video:"https://youtu.be/erXCGdoBrtI?si=uAHQmaXQJgg8xpqC"},
{name:"Aloo Curry",img:"https://www.indianhealthyrecipes.com/wp-content/uploads/2022/04/potato-curry-aloo-curry.jpg",video:"https://youtu.be/JWvA7vy_PNs?si=jvbQ_EyMH1ydMeLp"},
{name:"dum Aloo",img:"https://i.ytimg.com/vi/VylXmj9L968/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDuz2G3ztKaar6ZNjZAomht05bBMg",video:"https://youtu.be/gxiSeTqblO4?si=HeIDHEkgGo-_orIq"}
];

}

else if(product=="onion"){

price="₹30 per kg";

recipes=[
{name:"Onion Pakora",img:"https://www.indianveggiedelight.com/wp-content/uploads/2020/02/air-fryer-onion-pakoda-featured.jpg",video:"https://youtu.be/nprmg1yz2vg?si=zCQyBgzHN-qxf3tj"},
{name:"Onion Salad",img:"https://www.indianhealthyrecipes.com/wp-content/uploads/2022/07/onion-salad-recipe.jpg",video:"https://youtu.be/qrkV4qp2-PQ?si=9wPXL7nOemAYfpfL"},
{name:"Onion Curry",img:"https://i.ytimg.com/vi/Zy541xKtQ6w/sddefault.jpg",video:"https://youtu.be/RfNdVykhAsA?si=MxnuZy6pGsIIM57X"}
];

}

else if(product=="dal"){

price="₹120 per kg";

recipes=[
{name:"Dal Tadka",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD4dKcPnFlczSSGURgI9-sPaHCHNteNbYAyA&s",video:"https://youtu.be/goSGlZnd62M?si=EOEqrCHNtjuU82DR"},
{name:"Dal Khichdi",img:"https://www.kannammacooks.com/wp-content/uploads/dal-khichdi-recipe-1-5.jpg",video:"https://youtu.be/XoIa8vj9aY8?si=0I566hNdABP1FgYS"},
{name:"Dal Pakora",img:"https://cookilicious.com/wp-content/uploads/2016/04/Moong-Pakoda-1.jpg",video:"https://youtu.be/jLDTqVoeZEw?si=STRYmm6rxQkL0hhC"}
];

}

else if(product=="wheat"){

price="₹25 per kg";

recipes=[
{name:"Roti",img:"https://masalaandchai.com/wp-content/uploads/2025/01/Indian-Roti.jpg",video:"https://youtu.be/hPpjrFHPJX8?si=q8zD7dJRb9Fx_6Ex"},
{name:"Paratha",img:"https://www.indianhealthyrecipes.com/wp-content/uploads/2025/08/paratha-recipe.jpg",video:"https://youtu.be/cP3RwsJL0Ws?si=x4g_CE_zsDwLRbcR"},
{name:"Wheat Halwa",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMzhrk3u84QwX80EFaSlssgV0yS-PLsaESqQ&s",video:"https://youtu.be/mvGK9YIzARM?si=sWQ3SBYVcaks5kS4"}
];

}

else if(product=="rice"){

price="₹60 per kg";

recipes=[
{name:"Fried Rice",img:"https://www.onceuponachef.com/images/2023/12/Fried-Rice-Hero-12.jpg",video:"https://youtu.be/w8JUhKshrzg?si=ugOa8ea-foXNtBKm"},
{name:"Lemon Rice",img:"https://www.cookwithmanali.com/wp-content/uploads/2016/01/South-Indian-Lemon-Rice-Recipe.jpg",video:"https://youtu.be/ovZPQjM_0r0?si=OfqESwkTLsokgzq7"},
{name:"Rice Cutlet",img:"https://www.indianveggiedelight.com/wp-content/uploads/2017/06/final_1_rice_cutlet-min.jpg",video:"https://youtu.be/DoX80dQtQ6w?si=aBz5QRn6SNGEGrHk"}
];

}

else if(product=="tomato"){

price="₹20 per kg";

recipes=[
{name:"Tomato Soup",img:"https://www.indianhealthyrecipes.com/wp-content/uploads/2022/11/tomato-soup-recipe-500x500.jpg",video:"https://youtu.be/CIg9-rnUAHM?si=7LnT-yyrOqgWykv4"},
{name:"Tomato Pasta",img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHiEIcssW22_9Ef0Y7JNmndRF8Ej3MIolfUQ&s",video:"https://youtu.be/rAdf_zJCNio?si=P1EWoQL4G0CCslDQ"},
{name:"Tomato Salad",img:"https://cdn.apartmenttherapy.info/image/upload/f_jpg,q_auto:eco,c_fill,g_auto,w_1500,ar_1:1/k%2FPhoto%2FRecipes%2F2019-07-recipe-juiciest-tomato-salad%2FBest-Juiciest-Tomato-Salad_021_40fbfb_cropped",video:"https://youtu.be/J2RRsa68Fl8?si=kc12tPg8qhxTAkVD"}
];

}

else if(product=="maida"){

price="₹48 per kg";

recipes=[
{name:"samosa",img:"https://www.indianhealthyrecipes.com/wp-content/uploads/2021/12/samosa-recipe.jpg",video:"https://youtu.be/ZsTMhSVtKDI?si=49Zw-SfLpZd647RB"},
{name:"cryspybiscuit",img:"https://i.ytimg.com/vi/ivFCzEGFKC0/maxresdefault.jpg",video:"https://youtu.be/6SBxRJh0j2w?si=9o9uhawsADQ97MAE"},
{name:"panipuri",img:"https://cdn1.foodviva.com/static-content/food-images/snacks-recipes/pani-puri/pani-puri.jpg",video:"https://youtu.be/-MKzC4bhWx4?si=wAxfkEGIImzh7Ppi"}        
]

}

else{

document.getElementById("marketPrice").innerText="Product not found";
document.getElementById("recipeResult").innerHTML="";
return;

}

document.getElementById("marketPrice").innerText="Market Price: "+price;

let container=document.getElementById("recipeResult");

container.innerHTML="";

recipes.forEach(function(recipe){

container.innerHTML+=`

<a href="${recipe.video}" target="_blank" style="text-decoration:none; color:black;">

<div class="recipe-box">

<img src="${recipe.img}">
<h4>${recipe.name}</h4>

</div>

</a>

`;

});

}

function findRestaurants(){

if(navigator.geolocation){

document.getElementById("locationStatus").innerText="Finding your location...";

navigator.geolocation.getCurrentPosition(function(position){

let lat = position.coords.latitude;
let lon = position.coords.longitude;

let mapsURL = "https://www.google.com/maps/search/restaurants/@"+lat+","+lon+",15z";

window.open(mapsURL,"_blank");

});

}

else{

document.getElementById("locationStatus").innerText="Geolocation not supported.";

}

}

function scrollToInventory(){

document.querySelector(".inventory").scrollIntoView({
behavior:"smooth"
});

}



function addToInventory(){

let item=document.getElementById("fridgeItem").value;

if(item===""){
alert("Enter an item");
return;
}

let list=document.getElementById("inventoryList");

let li=document.createElement("li");

li.innerText=item;

list.appendChild(li);

document.getElementById("fridgeItem").value="";

}
