// FILE: frontend/tailwind.config.js
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};

// ------------------------------------------------------

// FILE: frontend/postcss.config.js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};

// ------------------------------------------------------

// FILE: frontend/src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;
