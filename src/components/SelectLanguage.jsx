
const SelectLanguage = () => {
  
    return (
        <div className="flex flex-col">
            <label htmlFor="language" className="">
                Language
            </label>
            <select
                id="language"
                name="language"
                className="border-none
            outline-0"
            >
                <option value="normal">Normal english</option>
                <option value="normal">Nigerian english</option>
                <option value="normal">Pigin</option>
                <option value="normal">Slangs</option>
            </select>
        </div>
    );
};

export default SelectLanguage;
