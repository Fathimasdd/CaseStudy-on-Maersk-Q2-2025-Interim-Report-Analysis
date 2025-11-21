import React,{useState,useEffect,useRef}from'react'
import{Document,Page,pdfjs}from'react-pdf'
import'react-pdf/dist/esm/Page/AnnotationLayer.css'
import'react-pdf/dist/esm/Page/TextLayer.css'
import'./PDFViewer.css'

pdfjs.GlobalWorkerOptions.workerSrc=`//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`

const PDFViewer=({highlightText,highlightPage,onHighlightComplete})=>
{
  const[numPages,setNumPages]=useState(null)
  const[pageNumber,setPageNumber]=useState(1)
  const[pdfLoaded,setPdfLoaded]=useState(false)
  const pageRefs=useRef({})
  const highlightTimeoutRef=useRef(null)
  const manualScrollRef=useRef(false)
  const containerRef=useRef(null)
  const pageNumberRef=useRef(pageNumber)

  useEffect(()=>
  {
    pageNumberRef.current=pageNumber
  },[pageNumber])

  useEffect(()=>
  {
    if(highlightText&&highlightPage)
    {
      manualScrollRef.current=true
      setPageNumber(highlightPage)
      let attempts=0
      const maxAttempts=10
      const tryHighlight=()=>
      {
        attempts++
        const pageElement=pageRefs.current[highlightPage]
        const textLayers=pageElement?.querySelectorAll('.react-pdf__Page__textContent')
        if(textLayers&&textLayers.length>0)
        {
          highlightTextInPage(highlightPage,highlightText)
          if(onHighlightComplete)setTimeout(()=>onHighlightComplete(),100)
        }
        else if(attempts<maxAttempts)setTimeout(tryHighlight,200)
      }
      const timeout=setTimeout(tryHighlight,300)
      highlightTimeoutRef.current=timeout
    }
    return()=>
    {
      if(highlightTimeoutRef.current)clearTimeout(highlightTimeoutRef.current)
    }
  },[highlightText,highlightPage])

  useEffect(()=>
  {
    if(!manualScrollRef.current)return
    const pageElement=pageRefs.current[pageNumber]
    if(pageElement)pageElement.scrollIntoView({behavior:'smooth',block:'start'})
    const timeout=setTimeout(()=>
    {
      manualScrollRef.current=false
    },400)
    return()=>clearTimeout(timeout)
  },[pageNumber])

  useEffect(()=>
  {
    if(!pdfLoaded||!numPages||!containerRef.current)return
    const observer=new IntersectionObserver(entries=>
    {
      const visibleEntries=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)
      if(visibleEntries.length===0)return
      const visiblePage=parseInt(visibleEntries[0].target.dataset.pageNumber,10)
      if(!manualScrollRef.current&&visiblePage&&visiblePage!==pageNumberRef.current)
      {
        setPageNumber(visiblePage)
      }
    },
    {root:containerRef.current,threshold:[0.1,0.25,0.5,0.75]})
    Object.values(pageRefs.current).forEach(p=>{if(p)observer.observe(p)})
    return()=>observer.disconnect()
  },[pdfLoaded,numPages])

  const highlightTextInPage=(pageNum,text)=>
  {
    const pageElement=pageRefs.current[pageNum]
    if(!pageElement)return
    const existingHighlights=pageElement.querySelectorAll('.text-highlight')
    existingHighlights.forEach(h=>h.remove())
    const textLayers=pageElement.querySelectorAll('.react-pdf__Page__textContent')
    if(textLayers.length===0)
    {
      setTimeout(()=>highlightTextInPage(pageNum,text),200)
      return
    }

    const searchVariations=[
      text.toLowerCase(),
      text.toLowerCase().replace(/,/g,''),
      text.toLowerCase().replace(/etc/g,'etc.'),
      'gain on sale of non-current assets',
      'gain on sale of non-current assets, etc',
      'gain on sale of non-current assets, etc.',
      'gain on sale of non-current assets, etc., net'
    ]

    textLayers.forEach(textLayer=>
    {
      const spans=Array.from(textLayer.querySelectorAll('span'))
      let fullText=''
      spans.forEach(s=>fullText+=(s.textContent||'')+' ')
      const fullTextLower=fullText.toLowerCase()

      let textIndex=-1,searchText=''
      for(const v of searchVariations)
      {
        textIndex=fullTextLower.indexOf(v)
        if(textIndex!==-1)
        {
          searchText=v
          break
        }
      }

      if(textIndex===-1)
      {
        const words=text.toLowerCase().split(/\s+/).filter(w=>w.length>3)
        if(words.length>0)
        {
          const mainWord=words.find(w=>w.length>5)||words[0]
          textIndex=fullTextLower.indexOf(mainWord)
          if(textIndex!==-1)searchText=mainWord
        }
      }

      if(textIndex!==-1&&searchText)
      {
        let charCount=0,startSpan=null,endSpan=null
        for(let i=0;i<spans.length;i++)
        {
          const span=spans[i]
          const spanText=span.textContent||''
          const spanLength=spanText.length
          if(startSpan===null&&charCount+spanLength>=textIndex)startSpan=span
          if(startSpan!==null&&charCount+spanLength>=textIndex+searchText.length)
          {
            endSpan=span
            break
          }
          charCount+=spanLength+1
        }

        if(startSpan&&endSpan)
        {
          const startRect=startSpan.getBoundingClientRect()
          const endRect=endSpan.getBoundingClientRect()
          const layerRect=textLayer.getBoundingClientRect()
          const highlight=document.createElement('div')
          highlight.className='text-highlight'
          highlight.style.position='absolute'
          highlight.style.backgroundColor='#ffff00'
          highlight.style.opacity='0.5'
          highlight.style.pointerEvents='none'
          highlight.style.zIndex='10'
          highlight.style.borderRadius='2px'
          highlight.style.left=`${startRect.left-layerRect.left}px`
          highlight.style.top=`${startRect.top-layerRect.top}px`
          highlight.style.width=`${endRect.right-startRect.left}px`
          highlight.style.height=`${Math.max(startRect.height,endRect.height)}px`
          if(getComputedStyle(textLayer).position==='static')textLayer.style.position='relative'
          textLayer.appendChild(highlight)
          highlight.scrollIntoView({behavior:'smooth',block:'center'})
          setTimeout(()=>{if(highlight.parentElement)highlight.remove()},5000)
        }
      }
    })
  }

  const onDocumentLoadSuccess=({numPages})=>
  {
    setNumPages(numPages)
    setPdfLoaded(true)
  }

  const onDocumentLoadError=error=>
  {
    console.error('Error loading PDF:',error)
  }

  return(
    <div className="pdf-viewer">
      <div className="pdf-controls">
        <button onClick={()=>
        {
          manualScrollRef.current=true
          setPageNumber(p=>Math.max(1,p-1))
        }}disabled={pageNumber<=1}>Previous</button>

        <span className="page-info">Page {pageNumber} of {numPages||'--'}</span>

        <button onClick={()=>
        {
          manualScrollRef.current=true
          setPageNumber(p=>Math.min(numPages||1,p+1))
        }}disabled={pageNumber>=(numPages||1)}>Next</button>
      </div>

      <div className="pdf-document-container"ref={containerRef}>
        <Document
          file="/Maersk.pdf"
          onLoadSuccess={onDocumentLoadSuccess}
          onLoadError={onDocumentLoadError}
          loading={<div className="loading">Loading PDF...</div>}
          error={<div className="error">Error loading PDF.</div>}
        >
          {pdfLoaded&&numPages&&
            Array.from(new Array(numPages),(el,index)=>
            (
              <div
                key={`page-${index+1}`}
                ref={el=>pageRefs.current[index+1]=el}
                className="page-wrapper"
                data-page-number={index+1}
              >
                <Page pageNumber={index+1}renderTextLayer={true}renderAnnotationLayer={true}scale={1.2}/>
              </div>
            ))
          }
        </Document>
      </div>
    </div>
  )
}

export default PDFViewer
