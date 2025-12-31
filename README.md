# Legal Awareness Web Application

A simple and clean React-based web application for searching and filtering legal information. This project demonstrates keyword-based search functionality with a responsive, accessible interface.

## Features

- **Keyword-based Search**: Search legal information by keywords, title, category, or description
- **Dynamic Filtering**: Real-time filtering as you type
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Accessible**: Built with accessibility best practices (ARIA labels, keyboard navigation)
- **Clean UI**: Modern, user-friendly interface with smooth interactions

## Project Structure

```
legal_awareness/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx      # Search input component
│   │   ├── LegalCard.jsx       # Individual legal information card
│   │   └── LegalList.jsx       # List of legal cards
│   ├── data/
│   │   └── legalData.js        # Sample legal information data
│   ├── App.jsx                 # Main application component
│   ├── App.css                 # Application styles
│   └── main.jsx                # Application entry point
├── index.html                  # HTML template
├── package.json                # Dependencies and scripts
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

To preview the production build:

```bash
npm run preview
```

## How It Works

1. **Search Functionality**: The search bar filters legal information in real-time as you type
2. **Filtering Logic**: The app searches across:
   - Title
   - Category
   - Description
   - Keywords
3. **Display**: Matching results are displayed as cards with expandable details

## Code Structure

The code is intentionally kept simple and easy to understand:

- **Components**: Small, focused React components
- **State Management**: Uses React hooks (useState, useMemo) for simple state management
- **Styling**: Plain CSS with clear, readable styles
- **Data**: Sample legal data stored in a simple JavaScript array

## Customization

- **Add More Legal Information**: Edit `src/data/legalData.js` to add more entries
- **Modify Styling**: Update `src/App.css` to change the appearance
- **Adjust Search Logic**: Modify the filtering logic in `src/App.jsx`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational purposes only.

