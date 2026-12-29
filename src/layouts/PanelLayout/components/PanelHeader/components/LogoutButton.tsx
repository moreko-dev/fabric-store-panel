import { LuLogOut } from "react-icons/lu";
import { CustomButton } from "../../../../../components/Buttons";

function LogoutButton() {
  return (
    <CustomButton variant="danger">
      <LuLogOut />
    </CustomButton>
  );
}

export default LogoutButton;
