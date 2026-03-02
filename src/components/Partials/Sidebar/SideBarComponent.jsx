import SideBarButton from "./SIdeBarButton";
import { FaFireAlt } from "react-icons/fa";
import { BsStars } from "react-icons/bs";
import { RiMovie2AiLine } from "react-icons/ri";
import { IoTv } from "react-icons/io5";
import { MdGroups2 } from "react-icons/md";

const SideBarComponent = ({ title }) => {
    const sideBarButtons = [
        {title: "Trending", Icon: <FaFireAlt />, link:"/trending"},
        {title: "Popular", Icon: <BsStars />, link:"/popular"},
        {title: "Movies", Icon: <RiMovie2AiLine />, link:"/movie"},
        {title: "TV Shows", Icon: <IoTv />, link:"/tv"},
        {title: "People", Icon: <MdGroups2 />, link:"/people"},
    ]
  return (
    <>
      <h1 className="text-slate-200 text-md font-semibold pl-2 mb-4 mt-8">{title}</h1>
      <nav className="flex flex-col gap-2">
        {sideBarButtons.map((button) => (
            <SideBarButton key={button.title} Icon={button.Icon} title={button.title} link={button.link} />
        ))}
      </nav>
    </>
  );
};

export default SideBarComponent;

