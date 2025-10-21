import { Toaster } from 'react-hot-toast'; 
import Navbar from "./components/Navbar";
import "./global.css";
import Footer from './components/Footer';


export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <body >
        <Navbar/>
        <Toaster position="top-center" /> 
        {children}
        <Footer/>
      </body>
    </html>
  );
}
