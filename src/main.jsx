//react라이브러리 패키지와 reacdom 라이브러리 패키지를 import한다
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//index.css 파일의 css 서식을 적용한다
import './index.css'
//App.jsx 파일에 구현된 App 컴포넌트를 import한다 리액트 앱의 구성요소는 컴포넌트이다
import App from './App.jsx'

//<div id="root"></div>태그에 App컴포넌트를 렌더링 한다
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
