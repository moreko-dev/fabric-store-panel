import { useState } from "react";
import toast from "react-hot-toast";
import { LuLoader, LuLogOut } from "react-icons/lu";
import { useNavigate } from "react-router";
import useAuth from "../../../../../app/providers/auth/useAuth";
import { CustomButton } from "../../../../../components/Button/Buttons";
import Modal from "../../../../../components/Modal";
import { getErrorMessage } from "../../../../../lib/supabase/supabaseErrors";

function LogoutButton() {
  const [logoutModalShow, setLogoutModalShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { signOut } = useAuth();
  const navigate = useNavigate();

  const handleSignout = async () => {
    try {
      setIsLoading(true);
      await signOut();
      navigate("/auth");
      toast.success("از سیستم خارج شدید.");
    } catch (error) {
      setIsLoading(false);
      toast.error(getErrorMessage(error as Error));
    }
  };

  return (
    <>
      <CustomButton variant="danger" onClick={() => setLogoutModalShow(true)}>
        <LuLogOut />
      </CustomButton>
      {logoutModalShow && (
        <Modal
          title="خروج از پنل مدیریت"
          onClose={() => setLogoutModalShow(false)}
          onSubmit={handleSignout}
          Actions={({ onClose, onSubmit }) => (
            <>
              <CustomButton className="px-4! py-1!" onClick={onClose}>
                انصراف
              </CustomButton>
              <CustomButton
                className="px-4! py-1! flex gap-2 items-center"
                variant="danger"
                onClick={onSubmit}
                disabled={isLoading}
              >
                {isLoading && <LuLoader className="animate-spin" />}
                خروج
              </CustomButton>
            </>
          )}
        >
          <p>مایلید از سیستم خارج شوید؟</p>
        </Modal>
      )}
    </>
  );
}

export default LogoutButton;
