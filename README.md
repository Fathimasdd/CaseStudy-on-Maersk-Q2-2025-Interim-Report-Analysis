# Maersk Q2 2025 Report Analysis App

A React.js web application that displays the Maersk Q2 2025 Interim Report PDF alongside an analysis panel with clickable references. Clicking on reference [3] highlights "Gain on sale of non-current assets, etc" in the PDF.

## Features

- **PDF Viewer**: Left panel displays the PDF with navigation controls
- **Analysis Panel**: Right panel shows analysis text with clickable references
- **Text Highlighting**: Clicking [3] highlights the relevant text in yellow in the PDF
- **Responsive Design**: Adapts to different screen sizes

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add PDF file:**
   - Place your `Maersk.pdf` file in the `public` folder
   - The app expects the file at `/Maersk.pdf`

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Usage

1. The PDF will load in the left panel
2. Navigate through pages using Previous/Next buttons
3. Click on reference [3] in the analysis panel to highlight "Gain on sale of non-current assets, etc" in the PDF
4. The highlight appears in yellow and automatically scrolls to the relevant page

## Technologies Used

- React 18
- Vite
- react-pdf (for PDF rendering)
- pdfjs-dist (PDF.js library)

## Project Structure

```
cloud_motiv/
├── public/
│   └── Maersk.pdf          # Place your PDF here
├── src/
│   ├── components/
│   │   ├── PDFViewer.jsx   # PDF display and highlighting logic
│   │   ├── PDFViewer.css
│   │   ├── AnalysisPanel.jsx # Analysis text with references
│   │   └── AnalysisPanel.css
│   ├── App.jsx             # Main app component
│   ├── App.css
│   ├── main.jsx            # Entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Notes

- The highlighting works by searching for text in the PDF's text layer
- The highlight appears for 3 seconds before automatically removing
- Make sure the PDF file is named `Maersk.pdf` and placed in the `public` folder




