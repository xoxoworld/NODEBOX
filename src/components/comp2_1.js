import React from "react";

// Comp2_1 컴포넌트 생성, 부모로 부터 받은 값 출력후 export, props 활용
export default function Comp2_1(props) {
  return (
    <div>
      <h2>{props.title}</h2>
      <p>{props.desc}</p>
    </div>
  );
}
