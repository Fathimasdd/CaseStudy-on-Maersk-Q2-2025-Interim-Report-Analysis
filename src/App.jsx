import React,{useState}from'react'
import PDFViewer from'./components/PDFViewer'
import AnalysisPanel from'./components/AnalysisPanel'
import'./App.css'

function App(){
  const[highlightText,setHighlightText]=useState(null)
  const[highlightPage,setHighlightPage]=useState(null)

  const handleReferenceClick=(refNumber,textToHighlight,pageNumber)=>{
    const defaultTexts={
      1:'ebitda of usd 2.3 bn',
      2:'ebitda increased to usd 2.3 bn',
      3:'gain on sale of non-current assets'
    }

    const defaultPages={
      1:3,
      2:5,
      3:15
    }

    const searchText=textToHighlight||defaultTexts[refNumber]||'ebitda'
    const targetPage=pageNumber||defaultPages[refNumber]||1

    setHighlightText(searchText)
    setHighlightPage(targetPage)
  }

  return(
    <div className="app-container">
      <div className="app-header">
        <h1>Maersk Q2 2025 Interim Report Analysis</h1>
      </div>
      <div className="app-content">
        <div className="pdf-panel">
          <PDFViewer
            highlightText={highlightText}
            highlightPage={highlightPage}
            onHighlightComplete={()=>{
              setTimeout(()=>{
                setHighlightText(null)
                setHighlightPage(null)
              },100)
            }}
          />
        </div>
        <div className="analysis-panel">
          <AnalysisPanel onReferenceClick={handleReferenceClick}/>
        </div>
      </div>
    </div>
  )
}

export default App
