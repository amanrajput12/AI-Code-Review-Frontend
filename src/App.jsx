import { useState,useEffect } from 'react'
import prism from "prismjs"
import 'prismjs/themes/prism-tomorrow.css';
import Editor from "react-simple-code-editor"
import axios from 'axios'
import Markdown from "react-markdown"
import rehypeHightlight from "rehype-highlight"
import 'highlight.js/styles/atom-one-dark.css';

import './App.css'



function App() {
const [codedata,setCodedata]=useState(`function sum(a,b){
    return a+b
}`);
const [review,setReview]=useState("");


  useEffect(() => {
    prism.highlightAll();
  }, []);

 async function reviewcode(){
const response = await axios.post("https://ai-code-review-backend-rouge.vercel.app/ai/review",{codedata})
 console.log(response.data);
 setReview(response.data);
}

  return (
  <>
  <main>
    <div className="left">
      <div className="code">
  <Editor
    value={codedata}
    onValueChange={code => setCodedata(code)}
    highlight={code => prism.highlight(code, prism.languages.javascript, 'javascript')}
    padding={10}
    style={{
      fontFamily: '"Fira code", "Fira Mono", monospace',
      border:"none",
      fontSize: 15,
      color:"#f8f8f2",
      minHeight:"400px",
      width:"100%",
      height:"100%"
    }}
  />
      
      </div>
      <div onClick={reviewcode} className="review">Review</div>
    </div>
    <div className="right">
     <Markdown rehypePlugins={[rehypeHightlight]}>{review}</Markdown>
    </div>
  </main>
  </>
  )
}

export default App
