import React, { useState } from "react";
import { LuEye, LuEyeOff } from "react-icons/lu";

interface FormSectionWrapperProps {
  children: React.ReactNode;
  direction?: "row" | "col";
}

type FormWrapperProps = { children: React.ReactNode } & Pick<
  React.ComponentProps<"div">,
  "className"
>;

interface FormLabelProps {
  labelKey: string;
  label: string;
  isRequired: boolean;
}

interface FormErrorProps {
  error: string;
}

interface FormSharedProps {
  labelKey: string;
  label?: string;
  isRequired?: boolean;
  error?: string;
  direction?: FormSectionWrapperProps["direction"];
}

type FormInputProps = FormSharedProps &
  Omit<React.ComponentProps<"input">, "id">;

type FormPasswordProps = Omit<FormInputProps, "type">;

type FormTextAreaProps = FormSharedProps &
  Omit<React.ComponentProps<"textarea">, "id">;

type FormButtonProps = Omit<FormSharedProps, "direction"> & {
  Button: React.ReactNode;
};

type FormCustomInputProps = FormSharedProps & {
  InputComponent: React.ReactNode;
};

const DIR_CN = {
  row: "flex-row items-center justify-between",
  col: "flex-col",
};

const INPUT_CN = (error?: string) => {
  return [
    "w-full outline-none py-1 px-2 rounded",
    "bg-bg-muted text-text-primary border",
    "transition-colors duration-200",
    "placeholder:text-text-muted",
    `${
      error
        ? "border-border-error"
        : "border-border-input hover:border-border-hover focus:border-border-focus"
    }`,
  ].join(" ");
};

function FormSectionWrapper({
  children,
  direction = "col",
}: FormSectionWrapperProps) {
  return <div className={`flex ${DIR_CN[direction]} gap-1`}>{children}</div>;
}

function FormLabel({ labelKey, label, isRequired }: FormLabelProps) {
  return (
    <label
      htmlFor={labelKey}
      className="shrink-0 text-text-secondary flex gap-1"
    >
      {label}
      {isRequired && <span className="text-border-error">*</span>}
    </label>
  );
}

function FormError({ error }: FormErrorProps) {
  return <span className="text-xs text-border-error">{error}</span>;
}

export function FormWrapper({ children, className }: FormWrapperProps) {
  return <div className={`flex flex-col gap-4 ${className}`}>{children}</div>;
}

export function FormSBSWrapper({ children, className }: FormWrapperProps) {
  return <div className={`flex gap-4 *:flex-1 ${className}`}>{children}</div>;
}

export function FormInput({
  labelKey,
  label,
  type = "text",
  className,
  isRequired = false,
  direction = "col",
  error,
  ...rest
}: FormInputProps) {
  return (
    <FormSectionWrapper direction={direction}>
      {label && (
        <FormLabel labelKey={labelKey} label={label} isRequired={isRequired} />
      )}
      <input
        type={type}
        id={labelKey}
        className={[INPUT_CN(error), className].join(" ")}
        {...rest}
      />
      {error && <FormError error={error} />}
    </FormSectionWrapper>
  );
}

export function FormPassword({
  labelKey,
  label,
  className,
  isRequired = false,
  direction = "col",
  error,
  ...rest
}: FormPasswordProps) {
  const [type, setType] = useState<"text" | "password">("text");

  const toggle = () => {
    setType((prev) => (prev === "text" ? "password" : "text"));
  };

  return (
    <FormSectionWrapper direction={direction}>
      {label && (
        <FormLabel labelKey={labelKey} label={label} isRequired={isRequired} />
      )}
      <div className="relative">
        <input
          id={labelKey}
          type={type}
          className={[INPUT_CN(error), className].join(" ")}
          {...rest}
        />
        <button
          type="button"
          onClick={toggle}
          className="absolute top-1 left-1 h-[calc(100%-8px)] aspect-square rounded flex items-center justify-center transition-colors duration-200 text-root"
        >
          {type === "text" ? <LuEye /> : <LuEyeOff />}
        </button>
      </div>
      {error && <FormError error={error} />}
    </FormSectionWrapper>
  );
}

export function FormTextArea({
  labelKey,
  label,
  className,
  isRequired = false,
  direction = "col",
  error,
  ...rest
}: FormTextAreaProps) {
  return (
    <FormSectionWrapper direction={direction}>
      {label && (
        <FormLabel labelKey={labelKey} label={label} isRequired={isRequired} />
      )}
      <textarea
        id={labelKey}
        className={[INPUT_CN(error), className, "min-h-10 max-h-50"].join(" ")}
        {...rest}
      ></textarea>
      {error && <FormError error={error} />}
    </FormSectionWrapper>
  );
}

export function FormButton({
  labelKey,
  label,
  isRequired = false,
  error,
  Button,
}: FormButtonProps) {
  return (
    <FormSectionWrapper direction="row">
      {label && (
        <FormLabel labelKey={labelKey} label={label} isRequired={isRequired} />
      )}
      {Button}
      {error && <FormError error={error} />}
    </FormSectionWrapper>
  );
}

export function FormCustomInput({
  labelKey,
  label,
  isRequired = false,
  direction,
  error,
  InputComponent,
}: FormCustomInputProps) {
  return (
    <FormSectionWrapper direction={direction}>
      {label && (
        <FormLabel labelKey={labelKey} label={label} isRequired={isRequired} />
      )}
      <div className="bg-bg-muted rounded overflow-x-hidden overflow-y-auto max-h-100 p-2">
        {InputComponent}
      </div>
      {error && <FormError error={error} />}
    </FormSectionWrapper>
  );
}
