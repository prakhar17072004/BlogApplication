import React, { useContext } from 'react';
import { CiLight, CiDark } from "react-icons/ci";
import { Link } from 'react-router-dom';
import { BlogContext } from '../context/BlogContext';

const Navbar = () => {
  const { theme, toggleTheme } = useContext(BlogContext);

  return (
   <header className={`sticky top-0 z-50 shadow-md ${
  theme === 'light' 
    ? 'bg-white/80 border-b border-gray-200 backdrop-blur-md' 
    : 'bg-slate-900/80 border-b border-slate-700 backdrop-blur-md'
}`}>
  <nav className="container mx-auto flex flex-wrap justify-between items-center p-4 font-sans">
    <div className={`text-2xl font-bold ${
      theme === 'light' ? 'text-indigo-600' : 'text-indigo-400'
    }`}>
      <Link to="/">Blog App</Link>
    </div>

    <div className="flex gap-4 items-center">
      <Link to="/post-blog">
        <button className="py-2 px-4 bg-indigo-600 text-white font-bold rounded-md hover:bg-indigo-700 transition-colors">
          Post Blog
        </button>
      </Link>

      <button 
        onClick={toggleTheme}
        className={`py-2 px-4 font-bold rounded-md transition-colors text-2xl ${
          theme === 'light' 
            ? 'bg-gray-200 text-gray-800 hover:bg-gray-300' 
            : 'bg-slate-700 text-white hover:bg-slate-600'
        }`}
      >
        {theme === 'light' ? <CiDark /> : <CiLight />}
      </button>
    </div>
  </nav>
</header>

  );
};

export default Navbar;