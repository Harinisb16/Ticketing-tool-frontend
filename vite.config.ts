// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import path from "path";

// export default defineConfig(({ mode }) => {
//   if (mode === "widget") {
//     return {
//       plugins: [react()],
//       build: {
//         outDir: "widget-dist",
//         emptyOutDir: true,
//         rollupOptions: {
//           input: path.resolve(__dirname, "widget.html"),
//         },
//       },
//     };
//   }

//   return {
//     plugins: [react()],
//   };
// });

// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import path from "path";

// export default defineConfig(({ mode }) => {
//   if (mode === "widget") {
//     return {
//       base: "./", // ⭐ VERY IMPORTANT FIX
//       plugins: [react()],
//       build: {
//         outDir: "widget-dist",
//         emptyOutDir: true,
//         rollupOptions: {
//           input: path.resolve(__dirname, "widget.html"),
//         },
//       },
//     };
//   }

//   return {
//     plugins: [react()],
//   };
// });


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "widget-main.tsx", // your widget entry file
      name: "ChatWidget",
      fileName: "chat-widget",
      formats: ["iife"], // important!
    },
  },
});
