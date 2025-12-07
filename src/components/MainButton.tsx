interface MainButtonsProps {
  btnTitle: string;
  btnStyle: string;
  handleBtnClick: () => void;
}

const MainButton = ({
  btnTitle,
  btnStyle,
  handleBtnClick,
}: MainButtonsProps) => {
  return (
    <button
      onClick={handleBtnClick}
      className={`text-lg md:text-xl font-medium px-5 py-2.5 rounded-xl cursor-pointer
         duration-300 hover:shadow-2xl hover:scale-105 ${btnStyle}`}
    >
      {btnTitle}
    </button>
  );
};

export default MainButton;
