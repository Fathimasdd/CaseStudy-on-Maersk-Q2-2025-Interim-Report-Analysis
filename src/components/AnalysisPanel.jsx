import React from 'react'
import './AnalysisPanel.css'

const ReferenceLink=({number,text,page,onReferenceClick})=>{
  const handleClick=e=>{
    e.preventDefault()
    const searchText=text||`reference ${number}`
    if(onReferenceClick){
      onReferenceClick(number,searchText,page)
    }
  }

  return(
    <span
      className="reference-link"
      onClick={handleClick}
      title={`Click to highlight in PDF${page?` (Page ${page})`:''}`}
    >
      [{number}]
    </span>
  )
}

const AnalysisPanel=({onReferenceClick})=>{
  return(
    <div className="analysis-panel">
      <div className="analysis-section">
        <h2>Analysis</h2>
        <p>No extraordinary or one-off items affecting EBITDA were reported in Maersk's Q2 2025 results.</p>
        <p>
          The report explicitly notes that EBITDA improvements stemmed from operational performance—
          including volume growth, cost control, and margin improvement across Ocean, Logistics &
          Services, and Terminals segments <ReferenceLink number={1} text="EBITDA of USD 2.3 bn driven by operational improvements" page={3} onReferenceClick={onReferenceClick}/> <ReferenceLink number={2} text="EBITDA increase driven by higher revenue and cost management" page={5} onReferenceClick={onReferenceClick}/>. 
          Gains or losses from asset sales, which could qualify as extraordinary items, are shown 
          separately under EBIT and not included in EBITDA. The gain on sale of non-current assets 
          was USD 25 m in Q2 2025, significantly lower than USD 208 m in Q2 2024, but these affect 
          EBIT, not EBITDA <ReferenceLink number={3} text="Gain on sale of non-current assets, etc" page={15} onReferenceClick={onReferenceClick}/>. 
          Hence, Q2 2025 EBITDA reflects core operating activities without one-off extraordinary adjustments.
        </p>
      </div>

      <div className="findings-section">
        <h2>Findings</h2>

        <div className="finding-item">
          <h3>Page 3 — Highlights Q2 2025</h3>
          <p>
            EBITDA increase (USD 2.3 bn vs USD 2.1 bn prior year) attributed to operational improvements; no
            mention of extraordinary or one-off items. <ReferenceLink number={1} text="EBITDA of USD 2.3 bn driven by operational improvements" page={3} onReferenceClick={onReferenceClick}/>
          </p>
        </div>

        <div className="finding-item">
          <h3>Page 5 — Review Q2 2025</h3>
          <p>
            EBITDA rise driven by higher revenue and cost control across all segments; no extraordinary gains
            or losses included. <ReferenceLink number={2} text="EBITDA increased to USD 2.3 bn driven by higher revenue and cost management" page={5} onReferenceClick={onReferenceClick}/>
          </p>
        </div>

        <div className="finding-item">
          <h3>Page 15 — Condensed Income Statement</h3>
          <p>
            Gain on sale of non-current assets USD 25 m (vs USD 208 m prior year) reported separately below
            EBITDA; therefore, not part of EBITDA. <ReferenceLink number={3} text="Gain on sale of non-current assets, etc" page={15} onReferenceClick={onReferenceClick}/>
          </p>
        </div>
      </div>

      <div className="supporting-evidence-section">
        <h2>Supporting Evidence</h2>

        <div className="evidence-item">
          <p><strong>[1]</strong> A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 3 →</p>
          <blockquote>
            "Maersk's results continued to improve year-on-year ... EBITDA of USD 2.3 bn (USD 2.1 bn) ...
            driven by volume and other revenue growth in Ocean, margin improvements in Logistics &
            Services and significant top line growth in Terminals."
          </blockquote>
        </div>

        <div className="evidence-item">
          <p><strong>[2]</strong> A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 5 →</p>
          <blockquote>
            "EBITDA increased to USD 2.3 bn (USD 2.1 bn) ... driven by higher revenue and cost management
            ... Ocean's EBITDA ... slightly increased by USD 36 m ... Logistics & Services contributed
            significantly with a USD 71 m increase ... Terminals' EBITDA increased by USD 50 m."
          </blockquote>
        </div>

        <div className="evidence-item">
          <p><strong>[3]</strong> A.P. Moller – Maersk Q2 2025 Interim Report (7 Aug 2025) — Page 15 →</p>
          <blockquote>
            "Gain on sale of non-current assets, etc., net 25 (208) ... Profit before depreciation, amortisation
            and impairment losses, etc. (EBITDA) 2,298"
          </blockquote>
        </div>
      </div>
    </div>
  )
}

export default AnalysisPanel
