import React from "react";

// Comp4 컴포넌트 생성, 부모로 부터 받은 값 title, list, selectItem 활용 목록 출력
function Comp4({ title, list, selectItem }) {
  // mapHTML에 li 태그 생성, key, 클릭시 실행할 함수, className 추가
  // className에는 cliked 속성의 값이 참이면 active 추가
  const mapHTML = list.map((item) => (
    <li
      key={item.id}
      onClick={() => selectItem(item.id)}
      className={item.clicked ? "active" : ""}
    >
      {item.desc}
    </li>
  ));

  return (
    <div>
      {title && <h2>{title}</h2>}
      <h3>map 목록</h3>
      <ul>{mapHTML}</ul>
    </div>
  );
}

export default Comp4;
