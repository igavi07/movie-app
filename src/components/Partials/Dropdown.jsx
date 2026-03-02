import { RiArrowDropDownLine } from "react-icons/ri";

// Helper function to format the options to a more readable form
const formatOption = (option) => {
  return option
    .split('_') // Split by underscores
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
    .join(' '); // Join the words with a space
};

const Dropdown = ({ title, options, func }) => {
  return (
    <div className="relative inline-block w-36">
      <select
        className="bg-slate-800 text-white px-4 py-2 rounded-lg outline-none w-full appearance-none cursor-pointer"
        onChange={(e) => func(e.target.value)}
        defaultValue="0"
      >
        <option value="0" disabled className="text-slate-500">
          {title}
        </option>
        {options.map((option) => (
          <option key={option} value={option}>
            {formatOption(option)} {/* Format the option text */}
          </option>
        ))}
      </select>
      {/* Custom arrow */}
      <span className="absolute inset-y-0 right-1 text-2xl mt-1 flex items-center pointer-events-none">
        <RiArrowDropDownLine />
      </span>
    </div>
  );
};

export default Dropdown;
