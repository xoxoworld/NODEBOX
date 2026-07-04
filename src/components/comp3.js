import React from "react";

// Comp3 컴포넌트 생성, 부모로 부터 받은 값 출력후 export, 구조분해 할당활용
function Comp3({ title, list }) {
  const forHTML = [];
  // for반복문으로 forHTML에 li 태그 생성
  for (let i = 0; i < list.length; i++) {
    forHTML.push(<li key={list[i].id}>{list[i].desc}</li>);
  }

  // forEach반복문으로 forHTML에 li 태그 생성
  const forEachHTML = [];
  list.forEach((item) => {
    forEachHTML.push(<li key={item.id}>{item.desc}</li>);
  });

  // map반복문으로 mapHTML 에 li 태그 생성
  const mapHTML = list.map((item) => (
    <li key={item.id}>{item.desc}</li>
  ));

  return (
    <div>
      <h2>{title}</h2>
      <h3>for 반복문 리스트</h3>
      <ul>{forHTML}</ul>
      <hr />
      <h3>forEach 반복문 리스트</h3>
      <ul>{forEachHTML}</ul>
      <hr />
      <h3>map 반복문 리스트</h3>
      <ul>{mapHTML}</ul>
    </div>
  );
}

export default Comp3;
