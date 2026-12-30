import { LuLogOut } from "react-icons/lu";
import { CustomButton } from "../../../../../components/Button/Buttons";

function LogoutButton() {
  return (
    <CustomButton variant="danger">
      <LuLogOut />
    </CustomButton>
  );
}

export default LogoutButton;
