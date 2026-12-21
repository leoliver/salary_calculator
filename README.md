# Salary Calculator

Desktop application for estimating net salary in Brazil, comparing CLT and PJ employment arrangements.

The application is being developed with JavaScript and Electron, with a focus on learning desktop application development, software architecture and Windows executable packaging.

## Features

- CLT net salary estimation.
- PJ net income estimation.
- INSS and IRRF calculations for CLT.
- Configurable effective tax rate for PJ.
- Additional expenses:
  - Transportation
  - Health insurance
  - Meal and food benefits
  - Other expenses
- Detailed breakdown of deductions.
- 2026 tax reference.

## Technologies

- JavaScript
- HTML5
- CSS3
- Node.js
- Electron
- Electron Forge

## Project Structure

```text
salary-calculator/
├── src/
│   ├── services/
│   │   └── salaryCalculator.js
│   ├── main.js
│   ├── preload.js
│   ├── index.html
│   ├── styles.css
│   └── renderer.js
├── forge.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Requirements

To run the project in development mode, you need:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/salary-calculator.git
```

Enter the project directory:

```bash
cd salary-calculator
```

Install dependencies:

```bash
npm install
```

## Running the Application

Start the application in development mode:

```bash
npm start
```

## Building the Application

To package the application:

```bash
npm run package
```

To generate distributable installers (after configuring the appropriate Electron Forge maker):

```bash
npm run make
```

Generated files are available in the `out/` directory.

## Project Status

This project is under development.

The current implementation is an initial version focused on salary estimation and desktop application packaging.

## Disclaimer

This application provides estimates for educational and informational purposes only. Its calculations should not be considered official payroll, accounting or tax calculations.

Actual taxes and deductions may vary depending on individual circumstances, applicable legislation and employment arrangements.

## License

ISC
