import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";


const Footer = () => {

    return (

        <div className="bg-[#1A1A2E] flex justify-between p-5 items-center text-gray-400 lg:p-10 lg:text-xl ">

            <div className="">@2026 Nithes</div>

            <div className="flex gap-2 lg:gap-8">

                <FaGithub size={25} className='text--500'/>
                <FaLinkedin size={25} className='text--500'/>
                <IoMdMail size={25} className='text-500'/>

            </div>

        </div>
    );
}

export default Footer;