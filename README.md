# Power of Attorney Questionnaire

A modern, responsive web application for creating Power of Attorney documents through a step-by-step questionnaire interface.

## Features

- **9 Comprehensive Sections**: Covers all aspects of Power of Attorney creation
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Step Navigation**: Easy navigation between sections with progress tracking
- **Form Validation**: Built-in validation and accessibility features
- **Modern UI**: Clean, professional interface using TailwindCSS
- **TypeScript**: Full type safety and better developer experience

## Sections Covered

1. **Type of Power of Attorney** - Ordinary, Durable, or Springing POA
2. **Principal Information** - Person granting the power
3. **Agent Information** - Person receiving the power (with optional alternate)
4. **Powers Granted** - Specific powers and restrictions
5. **Compensation & Administration** - Agent compensation and rules
6. **Third Parties and Notice** - Third-party reliance and revocation notice
7. **Signing & Formalities** - Execution requirements, witnesses, notarization
8. **Revocation of Previous Documents** - Handling of existing POA documents
9. **Additional Information & Notes** - Instructions and storage requirements

## Technology Stack

- **React 18** with TypeScript
- **TailwindCSS** for styling
- **Lucide React** for icons
- **Create React App** for build tooling

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or download the project files
2. Navigate to the project directory
3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. Start the development server:
   ```bash
   npm start
   ```
2. Open your browser and navigate to `http://localhost:3000`

### Building for Production

1. Create a production build:
   ```bash
   npm run build
   ```
2. The built files will be in the `build` directory

## Project Structure

```
src/
├── components/          # Individual section components
│   ├── Section1.tsx    # Type of Power of Attorney
│   ├── Section2.tsx    # Principal Information
│   ├── Section3.tsx    # Agent Information
│   ├── Section4.tsx    # Powers Granted
│   ├── Section5.tsx    # Compensation & Administration
│   ├── Section6.tsx    # Third Parties and Notice
│   ├── Section7.tsx    # Signing & Formalities
│   ├── Section8.tsx    # Revocation of Previous Documents
│   └── Section9.tsx    # Additional Information & Notes
├── types/
│   └── index.ts        # TypeScript type definitions
├── App.tsx             # Main application component
├── index.tsx           # Application entry point
└── index.css           # Global styles and Tailwind imports
```

## Key Features

### Form Data Management
- Centralized state management for all form data
- Type-safe form updates using TypeScript interfaces
- Persistent form state across navigation

### Responsive Design
- Mobile-first approach with TailwindCSS
- Adaptive layouts for different screen sizes
- Touch-friendly interface elements

### Accessibility
- Semantic HTML structure
- Proper form labels and ARIA attributes
- Keyboard navigation support
- Screen reader compatibility

### User Experience
- Progress indicator showing completion status
- Section-by-section navigation
- Clear visual hierarchy and spacing
- Helpful placeholder text and descriptions

## Customization

### Styling
The application uses TailwindCSS for styling. You can customize the appearance by:
- Modifying the `tailwind.config.js` file
- Updating the CSS classes in components
- Adding custom styles in `src/index.css`

### Form Fields
To add or modify form fields:
1. Update the TypeScript interfaces in `src/types/index.ts`
2. Modify the relevant section component
3. Update the initial form data in `App.tsx`

### Validation
Add form validation by:
1. Creating validation functions for each section
2. Implementing error states in the UI
3. Preventing navigation to next section until validation passes

## Legal Disclaimer

This application is for informational purposes only and does not constitute legal advice. Power of Attorney laws vary by state, and users should consult with qualified attorneys to ensure their documents meet all legal requirements.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is provided as-is for educational and informational purposes.
