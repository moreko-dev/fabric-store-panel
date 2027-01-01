import { LuEye } from "react-icons/lu";
import { CustomButton } from "../components/Button/Buttons";
import Divider from "../components/Divider";
import {
  FormCustomInput,
  FormInput,
  FormSBSWrapper,
  FormTextArea,
  FormWrapper,
} from "../components/Form/Form";
import PageHeader from "../components/PageHeader";
import CustomerSelector from "../features/customers/components/CustomerSelector";

function CustomerForm() {
  return (
    <>
      <PageHeader
        title="افزودن مشتری جدید"
        desc="از این بخش میتوانید، مشتری جدید اضافه کنید."
        defaultAction={{
          Icon: LuEye,
          label: "مشاهده‌ی مشتری‌ها",
          to: "/customers",
        }}
      />
      <Divider direction="horizontal" />
      <form>
        <FormWrapper>
          <FormSBSWrapper>
            <FormInput
              labelKey="first_name"
              label="نام کوچک:"
              placeholder="مثلا: علی"
              isRequired
            />
            <FormInput
              labelKey="last_name"
              label="نام خوانوادگی:"
              placeholder="مثلا: احمدی"
              isRequired
            />
            <FormInput
              labelKey="national_code"
              label="کد ملی:"
              placeholder="مثلا: ۰۵۹۲۴۳۴۵۹۸"
            />
          </FormSBSWrapper>
          <FormTextArea
            labelKey="address"
            label="آدرس:"
            placeholder="مثلا: ساوه، خیابان مالک‌اشتر، بین مالک‌اشتر ۸ و ۱۰"
          />
          <FormSBSWrapper>
            <FormCustomInput
              labelKey="referred_by"
              label="انتخاب معرف:"
              InputComponent={<CustomerSelector />}
            />
            <FormCustomInput
              labelKey="phones"
              label="اطلاعات تماس:"
              InputComponent={<></>}
            />
          </FormSBSWrapper>
          <CustomButton variant="primary" fullWidth>
            افزودن مشتری
          </CustomButton>
        </FormWrapper>
      </form>
    </>
  );
}

export default CustomerForm;
