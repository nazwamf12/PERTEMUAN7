import React from "react";
import Logo from "../assets/logonavbar.png";

export default function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-10 py-5 
      fixed top-0 z-50 bg-white/80 backdrop-blur-md shadow-lg">

      <div className="flex items-center gap-3">
        <img src={Logo} alt="Logo Ruang Ekspresi" className="w-9 h-9 drop-shadow-md" />
        <h1 className="font text-indigo-900 text-xl leading-tight font-semibold tracking-wide">
          <span className="block">ruang</span>
          <span className="block -mt-1">ekspresi</span>
        </h1>
      </div>

      <ul className="hidden md:flex gap-8 font text-gray-800">
        <li>
          <a 
            href="#home" 
            className="hover:text-indigo-600 transition relative group">
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>

        <li>
          <a 
            href="#about" 
            className="hover:text-indigo-600 transition relative group">
            About
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>

        <li>
          <a 
            href="#program" 
            className="hover:text-indigo-600 transition relative group">
            Program
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>

        <li>
          <a 
            href="#projects" 
            className="hover:text-indigo-600 transition relative group">
            Projects
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>

        <li>
          <a 
            href="#testimonials" 
            className="hover:text-indigo-600 transition relative group">
            Testimonials
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>

        <li>
          <a 
            href="#contact" 
            className="hover:text-indigo-600 transition relative group">
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-indigo-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
