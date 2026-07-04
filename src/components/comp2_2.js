import React from "react";

// Comp2_2 컴포넌트 생성, 부모로 부터 받은 값 출력후 export, 구조분해 할당활용
export default function Comp2_2({ title, desc }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{desc}</p>
    </div>
  );
}
