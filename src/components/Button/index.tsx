import { ButtonContainer } from "./styles";
import { IButtonProps } from "./types";

const Button = ({ title, onClick, isValid = true}: IButtonProps) => {
  return <ButtonContainer onClick={onClick} disabled={!isValid}>{title}</ButtonContainer>;
};

export default Button;
