import { Link } from "react-router-dom";

const SideBarButton = ({Icon, title, link}) => {
    return <Link to={link} className="text-slate-300 flex items-center gap-2 cursor-pointer hover:bg-[#4a4e69] hover:text-[#f2e9e4] px-3 py-2 rounded-lg transition-all duration-200">
        {Icon}
        <h1 className="text-sm ">{title}</h1>
    </Link>
}

export default SideBarButton;
