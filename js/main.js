//btn-all을 클릭했을때 header에 active라는 class를 toggle 시켜줘

const btnAll = document.querySelector(".btn-all");
const header = document.querySelector(".header");
const depth01List = document.querySelectorAll(".depth01");
const depth02List = document.querySelectorAll(".depth02");

btnAll.addEventListener("click", () => {
  header.classList.toggle("active");
  depth02List.forEach((depth02Item) => {
    depth02Item.style.height = "0px";
    depth02Item.classList.remove("active");
  });
  depth01List.forEach((depth01Item) => {
    depth01Item.classList.remove("active");
  });
});
//depth01에 click 이벤트 처리해보기 이때 active클래스를 toggle해보기

depth01List.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const depth02 = item.closest("li").querySelector(".depth02");
    depth02List.forEach((depth02Item) => {
      if (depth02Item !== depth02) {
        depth02Item.classList.remove("active");
        depth02Item.style.height = "0px";
      }
    });
    depth01List.forEach((depth01Item) => {
      if (depth01Item !== item) {
        depth01Item.classList.remove("active");
      }
    });
    item.classList.toggle("active");
    depth02.classList.toggle("active");
    if (depth02.classList.contains("active")) {
      depth02.style.height = depth02.scrollHeight + "px";
    } else {
      depth02.style.height = "0px";
    }
  });
});
