import Divider from "../components/Divider";
import { FormInput, FormPassword } from "../components/Form/Form";
import { PANELS_CN } from "../constants/UiConstants";

function Auth() {
  return (
    <div className="w-full h-dvh grid place-items-center">
      <form className={`${PANELS_CN} max-w-100 w-full`}>
        <h1 className="text-center text-xl text-text-accent p-2">
          ورود به سیستم
        </h1>
        <Divider direction="horizontal" />
        <FormInput
          labelKey="username"
          label="نام کاربری:"
          placeholder="نام کاربری..."
          isRequired
        />
        <FormPassword
          labelKey="password"
          label="رمز عبور:"
          placeholder="رمز عبور..."
          isRequired
        />
      </form>
    </div>
  );
}

export default Auth;
