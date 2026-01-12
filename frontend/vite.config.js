import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'




// export default defineConfig({
//   plugins: [react()],
//   server: {
//    open: "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
//   },
// });



// export default defineConfig({
//   plugins: [react()],
//   server: {
// open: "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
//   },
// });

export default defineConfig({
  plugins: [react()],
  server: {
open: true,
  },
});


// https://vite.dev/config/

// export default defineConfig({
//   plugins: [react()],
//   server: {
//     open:  "C:/Users/USER/AppData/Roaming/Microsoft/Windows/Start Menu/Programs/Google Chrome.lnk",
//   },
// });

// "C:/Program Files/Google/Chrome/Application/chrome.exe",
// export default defineConfig({
//   plugins: [react()],
//   server: {
//     open:{ 
// target: "http://localhost:5173",
//     app: {
//       name: "chrome",
//     },
//       },
//     },
//   });