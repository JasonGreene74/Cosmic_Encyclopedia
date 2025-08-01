# Cosmic Encyclopedia

Welcome to the Cosmic Encyclopedia project! This application is designed to provide users with an interactive way to explore various celestial objects, including planets, stars, and galaxies.

## Features

- **Dynamic Navigation**: Navigate through different celestial object categories using a user-friendly navigation bar.
- **Home Page**: An introductory page that provides an overview of the Cosmic Encyclopedia.
- **Dynamic Content Pages**: View detailed information about specific celestial objects based on user selection.
- **404 Not Found Page**: A user-friendly message for any routes that do not match the defined paths.

## Getting Started

To get started with the Cosmic Encyclopedia, follow these steps:

1. **Clone the Repository**:
   ```bash
   git clone <repository-url>
   cd cosmic-encyclopedia
   ```

2. **Install Dependencies**:
   Make sure you have Node.js installed, then run:
   ```bash
   npm install
   ```

3. **Run the Application**:
   Start the development server:
   ```bash
   npm start
   ```

4. **Open in Browser**:
   Visit `http://localhost:3000` to view the application.

## Project Structure

- `public/index.html`: Main HTML file for the application.
- `src/components/`: Contains reusable components like `Navigation` and `CelestialObjectPage`.
- `src/pages/`: Contains the main pages of the application, including `Home` and `NotFound`.
- `src/App.tsx`: Main application component that sets up routing.
- `src/index.tsx`: Entry point of the React application.
- `src/types/`: Contains TypeScript types and interfaces for celestial objects.
- `package.json`: Configuration file for npm dependencies and scripts.
- `tsconfig.json`: TypeScript configuration file.

## Contributing

Contributions are welcome! If you have suggestions for improvements or new features, please open an issue or submit a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for details.