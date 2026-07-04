import React, { useState } from "react";
import "./styles.css";
import Comp1 from "./components/comp1";
import Comp2_1 from "./components/comp2_1";
import Comp2_2 from "./components/comp2_2";
import Comp3 from "./components/comp3";
import Comp4 from "./components/comp4";

export default function App() {
  /*
  useState함수로 변수 features, 함수 setFeatures를 생성 
  기본값은 
  [
    {
      id: 1,
      desc: "페이지 이동 시 전체 페이지를 다시 로드하지 않고 필요한 부분만 업데이트하여 빠른 전환이 가능하다.",
      clicked:false
    },
    {
      id: 2,
      desc: "초기 로딩은 느릴 수 있으나 이후의 사용자 경험은 빠르고 매끄럽다.",
      clicked:false
    },
    {
      id: 3,
      desc: "클라이언트 측에서 라우팅을 처리하므로 서버 요청이 줄고 트래픽 부담이 감소한다.",
      clicked:false
    },
    {
      id: 4,
      desc: "프론트엔드 중심 구조로 백엔드와의 역할이 분리되어 유지보수가 용이하다.",
      clicked:false
    },
    {
      id: 5,
      desc: "SEO(검색 엔진 최적화)에 불리하며 이를 보완하기 위해 추가 설정이나 SSR 등이 필요하다.",
      clicked:false
    },
  ]
  */
  const [features, setFeatures] = useState([
    {
      id: 1,
      desc: "페이지 이동 시 전체 페이지를 다시 로드하지 않고 필요한 부분만 업데이트하여 빠른 전환이 가능하다.",
      clicked: false
    },
    {
      id: 2,
      desc: "초기 로딩은 느릴 수 있으나 이후의 사용자 경험은 빠르고 매끄럽다.",
      clicked: false
    },
    {
      id: 3,
      desc: "클라이언트 측에서 라우팅을 처리하므로 서버 요청이 줄고 트래픽 부담이 감소한다.",
      clicked: false
    },
    {
      id: 4,
      desc: "프론트엔드 중심 구조로 백엔드와의 역할이 분리되어 유지보수가 용이하다.",
      clicked: false
    },
    {
      id: 5,
      desc: "SEO(검색 엔진 최적화)에 불리하며 이를 보완하기 위해 추가 설정이나 SSR 등이 필요하다.",
      clicked: false
    }
  ]);

  // useState 함수를 통해 text 변수, setText 함수 생성, 초기값은 ''
  const [text, setText] = useState("");

  // useState 함수를 통해 count 변수, setCount 함수 생성, 초기값은 0
  const [count, setCount] = useState(0);

  // useState 함수를 통해 inputValue 변수, setInputValue 함수 생성, 초기값은 ''
  const [inputValue, setInputValue] = useState("");

  // handleClick 함수를 생성하여 Hello react 문구 출력
  const handleClick = () => {
    alert("Hello react");
  };

  // selectItem 함수를 생성한다. id값이 들어오면 features 배열에서 id값과 일치하는 원소의 clicked 속성의 값을 true로 변경하여 newFeatures 배열에 할당. setFetues 함수에 newFeatures 반영
  const selectItem = (id) => {
    const newFeatures = features.map((item) =>
      item.id === id ? { ...item, clicked: true } : item
    );
    setFeatures(newFeatures);
  };

  // handleSubmit 함수 생성
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(inputValue);
  };

  return (
    <div className="App">
      {/* Comp1 컴포넌트 실행 */}
      <Comp1 />

      <hr />
      {/* Comp2_1 컴포넌트 실행, title, desc 속성에 값 할당 */}
      <Comp2_1
        title="React의 특징"
        desc="Virtual DOM을 사용하여 UI 업데이트 속도가 빠르고 컴포넌트 단위 개발이 가능합니다."
      />

      <hr />
      {/* Comp2_2 컴포넌트 실행, title, desc 속성에 값 할당 */}
      <Comp2_2
        title="SPA의 특징"
        desc="페이지 이동 시 전체 페이지를 리로드하지 않고, 필요한 데이터만 비동기 수신하여 부분 업데이트합니다."
      />

      <hr />
      {/* Comp3 컴포넌트 실행, title, list 속성에 features 할당 */}
      <Comp3 title="SPA의 장단점" list={features} />

      <hr />
      <h2>이벤트</h2>
      {/* button 버튼을 클릭하면 handelClick 함수를 실행 */}
      <button onClick={handleClick}>hello button</button>
      <hr />
      <div>
        {/* input의 값이 변경되면 text 변수를 변경 */}
        <input onChange={(e) => setText(e.target.value)} value={text} />
        <p>{text}</p>
      </div>
      <hr />
      {/* +1 버튼을 클릭하면 count값을 1씩 증가시킨다. */}
      <p>현재 숫자: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <hr />
      {/* 
      form에 전송 이벤트가 발생하면 handleSubmit 함수를 실행한다.
      input의 값이 변경되면 setInputValue 함수를 통해 inputValue의 값을 수정한다. 
      input의 value에 inputValue가 출력되도록 한다.
      */}
      <form onSubmit={handleSubmit}>
        <input value={inputValue} onChange={(e) => setInputValue(e.target.value)} />
        <button type="submit">제출</button>
      </form>
      <hr />
      {/* Comp4 컴포넌트 실행, list에 features 할당, selectItem 속성에 selectItem 함수 할당 */}
      <Comp4 list={features} selectItem={selectItem} />
    </div>
  );
}
