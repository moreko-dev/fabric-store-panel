import { AiOutlineLoading } from "react-icons/ai";

function LoadingLayout() {
  return (
    <div className="select-none w-full h-dvh flex flex-col gap-4 items-center justify-center">
      <div className="flex gap-2 items-center">
        <AiOutlineLoading className="animate-spin" />
        در حال بارگزاری...
      </div>
      <p className="text-text-secondary text-sm max-w-100 text-center">
        در صورتی که بارگزاری این صفحه بیش از حد زمان برد، اتصال اینترنت خود را
        بررسی کرده و یا صفحه را رفرش کنید.
      </p>
    </div>
  );
}

export default LoadingLayout;
