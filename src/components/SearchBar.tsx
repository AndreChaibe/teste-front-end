import magnifyingGlassIcon from "../assets/icons/magnifyingGlass.svg";

const SearchBar = () => {
  return (
    <div className="search-bar">
      <input type="search" placeholder="O que você está procurando?" />
      <img src={magnifyingGlassIcon} alt="Ícone de lupa" />
    </div>
  );
};

export default SearchBar;
