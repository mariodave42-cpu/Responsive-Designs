import { IoMenu } from "react-icons/io5";
import { SiNike } from "react-icons/si";

const Header = () => {
  return (
    <header
      className="
    w-full
    h-[90px]
    bg-[black]
    flex
    justify-center
    items-center
    "
    >
      <main
        className="
        w-[90%]
        h-full
        flex
        justify-between
        items-center 
        "
      >
        <SiNike size="60px" className="text-white"/>
        <div className="
        hidden
        lg:flex w-[25%] justify-between text-white text-[20px] font-[600]
        ">
            <nav>About</nav>
            <nav>Product</nav>
            <nav>FAQs</nav>
        </div>
        <IoMenu size="40px" className="text-white lg:hidden" />
        <div className="
        hidden
        lg:flex w-[120px] h-[45px] bg-white rounded-[30px] justify-center items-center text-[20px] font-[600]
        ">Product</div>
      </main>
    </header>
  );
};

export default Header;
