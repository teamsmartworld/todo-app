import { useState } from "react";

function Header({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch?.(value);
  };

  return (
    <input 
      type="text" 
      className="form-control" 
      style={{width: '300px'}}
      placeholder="Search tasks..." 
      value={searchTerm}
      onChange={handleSearchChange}
    />
  );
}

export default Header;
