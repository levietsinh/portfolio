type ButtonProps = {
    label: React.ReactNode;
    onClick: () => void;
}
const Button = ({ label, onClick }: ButtonProps) => {
  return (
    <button className="bg-text-primary hover:opacity-80 text-black font-medium py-2 px-4 rounded-xl cursor-pointer " onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
