
1. Install npm install -D vitest jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
vitest = menjalankan test
jsdom = browser virtual
testing-library = render component
jest-dom = matcher tambahan
user-event = simulasi user

2. Buat folder src/test
3. Buat file test/setup.js
    - isi import "@testing-library/jest-dom/vitest";

4. Konfigurasi vite di "vite.config.js"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
    globals: false,
    setupFiles: "./src/test/setup.js",
  },
});

5. package.json tambah "test": "vitest" di script
