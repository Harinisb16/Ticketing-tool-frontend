import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
   optimizeDeps: {
    exclude: ["my-chat-app"] // 👈 tell Vite NOT to pre-bundle this
  },
  build: {
    lib: {
      entry: path.resolve(__dirname,  '../../../Users/Admin/Downloads/my-chat-app (3)/my-chat-app/src'), 
      name: "MyChatApp",
      fileName: "my-plugin",
      formats: ["es", "umd"] 
    },
    rollupOptions: {
      external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM"
        }
      }
    }
  }
});
