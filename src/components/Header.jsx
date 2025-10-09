import Logo from "./Logo";
import SearchBar from "./SearchBar";
 
const Header = () => {
    return (
        <div
            className="flex justify-between items-center gap-5
        bg-bahama-blue-500 shadow-md p-2 md:p-4"
        >
            <Logo />
            <SearchBar />
           
        </div>
    );
};
export default Header;
