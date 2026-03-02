import { FaInfoCircle, FaPhoneAlt } from "react-icons/fa";
import Logo from "../../../constants/Logo";
import SideBarButton from "./SIdeBarButton";
import SideBarComponent from "./SideBarComponent";

const Sidebar = () => {

  return (
    <div className="w-1/6 h-screen border-r border-slate-700 p-4">
      <Logo />
      <SideBarComponent title="New Feeds" />
      <hr className="border-slate-700 my-4" />
      <nav>
        <h1 className="text-slate-200 text-md font-semibold pl-2 mb-4">Website Information</h1>
        <SideBarButton title="About" Icon={<FaInfoCircle />} link="/about" />
        <SideBarButton title="Contact Us" Icon={<FaPhoneAlt />} link="/contact" />
      </nav>
    </div>
  );
};

export default Sidebar;
