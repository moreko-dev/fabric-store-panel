import { LuUserPlus } from "react-icons/lu";
import { Link } from "react-router";
import { getCustomButtonCn } from "../components/Button/ButtonUtils";
import Divider from "../components/Divider";
import PageEmptyState from "../components/PageEmptyState";
import PageHeader from "../components/PageHeader";
import PageTable, { type TableColumnsType } from "../components/PageTable";

type Customer = {
  id: number;
  fullname: string;
  refered_by: string;
  phone: string;
  address: string;
  action: string;
};

const customersColumns: TableColumnsType<Customer>[] = [
  { key: "id", value: "شناسه" },
  { key: "fullname", value: "نام کامل" },
  { key: "refered_by", value: "معرف" },
  { key: "phone", value: "شماره تماس" },
  { key: "address", value: "آدرس" },
  { key: "action", value: "عملیات" },
];

const customersData: Customer[] = [
  {
    id: 0,
    fullname: "علی احمدی",
    refered_by: "محمدرضا خوشرو",
    phone: "09123456789",
    address: "ساوه",
    action: "",
  },
  {
    id: 1,
    fullname: "محمدرضا خوشرو",
    refered_by: "علی احمدی",
    phone: "09123456789",
    address: "ساوه",
    action: "",
  },
];

function Customers() {
  return (
    <>
      <PageHeader
        title="لیست مشتریان"
        desc="در این صفحه میتوانید مشتریان خود را مشاهده کنید، آنها را ویرایش و یا حذف و یا اقدام به ایجاد مشتری جدید کنید."
        defaultAction={{
          label: "افزودن مشتری جدید",
          to: "/customers/new",
          Icon: LuUserPlus,
        }}
      />
      <Divider direction="horizontal" />
      {customersData.length === 0 ? (
        <PageEmptyState
          title="مشتری‌ای یافت نشد!"
          desc="لیست مشتریان شما خالی است! اولین مشتری خود را همین الان اضافه کنید."
          action={
            <Link
              to="/customers/new"
              className={`flex items-center gap-2 ${getCustomButtonCn({ variant: "primary", size: "sm" })}`}
            >
              <LuUserPlus />
              افزودن مشتری جدید
            </Link>
          }
        />
      ) : (
        <PageTable<Customer>
          columns={customersColumns}
          data={customersData}
          rowKey="id"
        />
      )}
    </>
  );
}

export default Customers;
