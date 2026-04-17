
// const flowers = document.querySelector('#flower');
// flowers.addEventListener ("click",() =>{
//   alert("Hey gautam, is this flower imagses")
// }
//  )

//  const cameraImg = document.querySelector('#camera')
//   cameraImg.addEventListener( "click",() =>{
//    confirm(" do you wanna  clicked this photos");
//   })

// // bubbling== first child click hunxa ani matrai parent bottom to top janxa
// // event propagation


//   const natures = document.querySelector('.nature')
//   natures.addEventListener('click', (e)=>{
//     console.log("natuer click")
  
//   }, false )

//    document.querySelector(".parent").addEventListener("click",()=>{
//     console.log("parent click ")


//    }, false)


//   //  solve bubbling use caputaring of stop event propagation


//   //  stop propagation = click garda parent nai dekhaudaina
 
//   //  this is caputring method
//    const natures = document.querySelector(".nature");
//    natures.addEventListener(
//      "click",
//      (e) => {
//       //  console.log("child click");
//      },
//      true,
//    );


//    document.querySelector(".parent").addEventListener(
//      "click",
//      (e) => {
//       //  console.log("parent click ");
//      },
//      true,
//    );


//   // preventDefault()

  document.querySelector(".google").addEventListener( 'click', (e)=>{
    e.preventDefault()
    console.log("link blcok")
  })


//   //keyDown

//   document.querySelector("#name").addEventListener("keydown", (e)=>{
//     console.log("Typeing " , e.key);
//   })
// document.querySelector("#name").addEventListener("keypress", (e) => {
//   console.log("Typeing ", e.key);
// });
// document.querySelector("#name").addEventListener("key", (e) => {
//   console.log("Typeing ", e.key);
// });

// // click
// document.querySelector(".sun").addEventListener("click" ,(e) =>{
//  console.log("click imges");
 
// })

// // dblclick == double click garda consle log hunxa
// document.querySelector(".sun").addEventListener("dblclick" ,(e) =>{
//  console.log(" double click imges");
 
// })

// // mouse down = mouse tala lagda 
// document.querySelector(".sun").addEventListener("mousedown", (e) => {
//   console.log("mouse tala click vayo");
// });
// // mouse up = mouse mathi lagda 
// document.querySelector(".sun").addEventListener("mouseup", (e) => {
//   console.log(" mouse mathi click vayo");
// });
// // mouseover = mouse mathi lagda 
// document.querySelector(".sun").addEventListener("mouseover", (e) => {
//   console.log("  mouse over click vayo");
// });
// // mouseout= mouse hatauda lagda 
// document.querySelector(".sun").addEventListener("mouseout", (e) => {
//   console.log("  mouse hatauda click vayo");
// });
// // mousemove= mouse yata uta move garda lagda 
// document.querySelector(".sun").addEventListener("mousemove", (e) => {
//   console.log("  mouse yatauta garda move vayo");
// });

// // timeStamp == page load huna kati time lago dekhau xa mileSecond ma 


// document.querySelector('.nature').addEventListener("click", (e) => {
//   console.log("TimeStamp:", e.timeStamp);
// });


 document.querySelector(".parent").addEventListener( 'click',(e)=>{
  console.log(e.target.tagName)
 })


