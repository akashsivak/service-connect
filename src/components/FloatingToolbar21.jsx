import "./FloatingToolbar.css";


import { RiLayoutGridFill } from "react-icons/ri";
import { FaRegBookmark } from "react-icons/fa6";
import { IoIosHelpCircleOutline } from "react-icons/io";

function FloatingToolbar() {
  return (
    <div className="floating-toolbar">
     
      <button className="tool-btn">
        <RiLayoutGridFill />
      </button>

    
      <button className="tool-btn">
        <FaRegBookmark />
      </button>


      <button className="tool-btn">⟳</button>


      <button className="tool-btn">🧾</button>

    
      <button className="tool-btn add">+</button>

  
      <button className="tool-btn">
        <IoIosHelpCircleOutline />
      </button>
    </div>
  );
}

export default FloatingToolbar;

