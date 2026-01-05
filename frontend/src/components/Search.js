import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Search({ onSearch }) {
    const [keyword,setKeyword]=useState("");
    const navigate= useNavigate();
    const handleSearch=()=>{
        navigate('/search?keyword='+keyword);
     }

    return(  
    <div className="input-group">
          <input
          onChange={(e)=>setKeyword(e.target.value)}
            type="text"
            id="search_field"
            className="form-control"
            onBlur={handleSearch}
            placeholder="Enter Product Name ..."
          />
          <div className="input-group-append">
            <button onClick={handleSearch} id="search_btn" className="btn">
              <i className="fa fa-search" aria-hidden="true"></i>
            </button>
          </div>
        </div>);}