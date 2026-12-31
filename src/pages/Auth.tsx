import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LuLoader } from "react-icons/lu";
import { useNavigate } from "react-router";
import { CustomButton } from "../components/Button/Buttons";
import Divider from "../components/Divider";
import { FormInput, FormPassword, FormWrapper } from "../components/Form/Form";
import { PANELS_CN } from "../constants/UiConstants";
import { signIn } from "../features/auth/services/auth.service";
import { getErrorMessage } from "../lib/supabase/supabaseErrors";

interface AuthFormType {
  username: string;
  password: string;
}

function Auth() {
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormType>({
    defaultValues: {
      username: "fabric-store-panel_admin@gmail.com",
      password: "@admin12344321",
    },
  });
  const navigate = useNavigate();

  const handleFormSubmit = async () => {
    const { username, password } = getValues();
    const { error } = await signIn(username, password);
    if (error) return toast.error(getErrorMessage(error));
    navigate("/");
    toast.success("با موفقیت وارد شدید.");
  };

  return (
    <div className="w-full h-dvh grid place-items-center">
      <form
        className={`${PANELS_CN} max-w-100 w-full`}
        onSubmit={handleSubmit(handleFormSubmit)}
      >
        <h1 className="text-center text-xl text-text-accent p-2">
          ورود به سیستم
        </h1>
        <Divider direction="horizontal" />
        <FormWrapper>
          <FormInput
            labelKey="username"
            label="نام کابری:"
            placeholder="نام کاربری..."
            isRequired
            error={errors.username?.message}
            autoComplete="off"
            {...register("username", {
              required: "نام کابری سیستم وارد نشده!",
            })}
          />
          <FormPassword
            labelKey="password"
            label="رمز عبور:"
            placeholder="رمز عبور..."
            isRequired
            error={errors.password?.message}
            autoComplete="off"
            {...register("password", {
              required: "رمز عبور سیستم وارد نشده!",
            })}
          />
          <CustomButton
            variant="primary"
            fullWidth
            disabled={isSubmitting}
            className="flex gap-2 items-center justify-center"
          >
            {isSubmitting && <LuLoader className="animate-spin" />}
            ورود به سیستم
          </CustomButton>
        </FormWrapper>
      </form>
    </div>
  );
}

export default Auth;
