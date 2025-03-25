/**
 * 
{word: 'Grateful', meaning: 'কৃতজ্ঞ', pronunciation: 'গ্রেটফুল', level: 3, sentence: 'I am grateful for your help.', …}
id
: 
7
level
: 
3
meaning
: 
"কৃতজ্ঞ"
partsOfSpeech
: 
"adjective"
points
: 
3
pronunciation
: 
"গ্রেটফুল"
sentence
: 
"I am grateful for your help."
synonyms
: 
Array(3)
0
: 
"thankful"
1
: 
"appreciative"
2
: 
"obliged"
length
: 
3
 */




console.log("never giv up");

const loadVidevariablesDetails= (variablId) => {

  console.log(variablId);
  const url = `https://openapi.programming-hero.com/api/word/${variablId }`
  fetch(url)
  .then((res)=> res.json())
  .then((data)=> disPlayloadVidevariablesDetails(data.data))
}
const disPlayloadVidevariablesDetails =(data) => {
  console.log(data);
  document.getElementById("Vocabulari_details").showModal()
  const detailsContainer = document.getElementById("details-container");
  detailsContainer.innerHTML = `
          <h1 class="text-2xl font-bold">  ${data.word} </h1>
          <p class="font-bold"> meaning </p>
          <h2 class="text-xl  ">  ${data.pronunciation} </h2>
          <p class="font-bold"> Example  </p>
          <h2>${data.meaning} </h2>
          <h2 class="text-xl">  ${data.sentence} </h2>
          <h1 class="font-bold"> সমার্থক শব্দ গুলো  </h1
          <button> ${data.synonyms} <button>

 
   `;
    
}

function selectionFaq() {
  window.location.href = "#accordion_area";
}
function lesson_section() {
  window.location.href= "#Vocabularies_id";
}

function vocabularies() {
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res)=> res.json())
    .then((data)=> disPlayvocabularies(data.data))
  };

  function loadvocabularies() {
  }

  const loadvocabulariesdata = (id) => {
    const url = `https://openapi.programming-hero.com/api/level/${id}`;

console.log(url);
fetch(url)
.then((response)=> response.json())
.then((data)=> {
  const clinkedButton = document.getElementById(`btn-${id}`)
  // clinkedButton.classList.add("active")
  console.log(clinkedButton)
  disPlayvocabulariesid(data.data)
})
  }


function disPlayvocabularies(data) {
    const vocabulariesContainer = document.getElementById("Vocabular")
    for(let dat of data)  {
        // console.log(dat);
      const vocabulariesDiv = document.createElement("div");
      vocabulariesDiv.innerHTML = `
              <button id="btn-${dat.id}" onclick="loadvocabulariesdata(${dat.level_no})" class="btn btn-sm text-blue-700 border-blue-600 hover:bg-blue-700 hover:text-white font-bold text-lg"> lesson-${dat.level_no} </button>
      `;
      vocabulariesContainer.append(vocabulariesDiv)
    }

}

const disPlayvocabulariesid= (datas)=>{
  const variablesContainer = document.getElementById("variables-container")
  variablesContainer.innerHTML = "" ;
  if (datas.length==0) {

variablesContainer.innerHTML=  `

<section class="bg-gray-100 text-center col-span-full py-8 rounded flex flex-col justify-center items-center  ">
    <div class="flex items-center justify-center">
       <img  class="" src="img/alert-error.png" alt="">
    </div>
   <div>
       <h2 class="pb-4"> এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</h2>
       <h1 class="text-2xl font-bold"> নেক্সট Lesson এ যান</h1>
   </div>  
</section>    
    
`;


    return ;
  }
  datas.forEach( data => {
  
    const variablesCard = document.createElement("div")
    variablesCard.innerHTML = `
  <div class=" bg-base-100 w-72 shadow-xl">

        <div class="card-body text-center">
          <h2 class="text-center font-bold "> ${data.word}</h2>
         <div>
          <p class="text-center "> Meaning /Pronounciation</p>
           <div class="flex"> <p> ${data.meaning} </p>
          <p class="text-center "> ${data.pronunciation} </p>
         </div>
         </div>
      
       <div class="flex justify-between">   
          <img onclick= loadVidevariablesDetails(${data.id}) class="w-5 h-5" src="icons8-exclamation-mark-32.png" alt="">
     <img class="w-4 h-4" src="icons8-audio-24.png" alt="">
       </div>  
        </div>
      </div>


    `;
    variablesContainer.append(variablesCard)

  });

}




document.getElementById("LoginBtn").addEventListener("click", function () {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();
  


   if (password === "123456") {
    console.log("log is successfuly" )

    document.getElementById("banner_section").style.display = "none"
    document.getElementById("hidded_nav").style.display = "block";

    document.getElementById("Lets_Learn_Vocabularies").style.display = "block";

    document.getElementById("Lesson_Select").style.display = "block";
    document.getElementById("accordion_area").style.display = "block";
   } else {
    alert("Wrong Password! Please try again")
   }


});




document.getElementById("footer_btn").addEventListener("click", function () {

  document.getElementById("accordion_area").scrollIntoView({behavior: "smooth"})
})
document.getElementById("learn_id").addEventListener("click", function () {

  document.getElementById("Vocabularies_id").scrollIntoView({behavior: "smooth"})
})

// selectionFaq()

// loadvocabularies()
  vocabularies()