const ERROR_MSG: Record<string, string> = {
  AuthRetryableFetchError:
    "اتصال به سرور بیش از حد طول کشید، لطفا اتصال خود را بررسی کنید.",
};

export function getErrorMessage(error: Error) {
  console.log(error.name);
  return ERROR_MSG[error.name] ?? "خطایی رخ داده است.";
}
