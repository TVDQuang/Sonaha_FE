"use client";

import { Button } from "@heroui/button";
import NextLink from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent } from "react";

import { SelectField, TextField } from "@/components/common/form-field";
import { PRICE_RANGES } from "@/constants";
import { useGetProvinceQuery } from "@/store/queries/province";
import { useGetTypePropertiesQuery } from "@/store/queries/type-properties";

/** The filters live in the address, so a result can be shared or reloaded. */
export default function PropertyFilterForm() {
  const router = useRouter();
  const params = useSearchParams();
  const { data: provinces } = useGetProvinceQuery();
  const { data: types } = useGetTypePropertiesQuery();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = new URLSearchParams();

    new FormData(event.currentTarget).forEach((value, name) => {
      if (value) next.set(name, value.toString().trim());
    });
    router.push(`/du-an?${next}`);
  };

  const valueOf = (name: string) => params.get(name) ?? "";

  return (
    <form
      // Fields keep their own value; a new address starts them over
      key={`${params}-${types?.length ?? 0}`}
      className="space-y-4"
      onSubmit={handleSubmit}
    >
      <TextField
        defaultValue={valueOf("name")}
        label="Tên dự án"
        name="name"
        type="search"
      />
      <TextField
        defaultValue={valueOf("province")}
        label="Tỉnh/Thành phố"
        name="province"
        suggestions={provinces?.map((province) => province.name) ?? []}
      />
      <TextField
        defaultValue={valueOf("district")}
        label="Quận/Huyện"
        name="district"
      />
      <SelectField
        defaultValue={valueOf("type")}
        label="Loại dự án"
        name="type"
        options={(types ?? []).map((type) => ({
          value: type.typePropertiesId,
          label: type.typePropertiesName,
        }))}
        placeholder="Tất cả"
      />
      <SelectField
        defaultValue={valueOf("price")}
        label="Khoảng giá"
        name="price"
        options={PRICE_RANGES}
        placeholder="Tất cả"
      />
      <SelectField
        defaultValue={valueOf("sort")}
        label="Sắp xếp"
        name="sort"
        options={[
          { value: "price_asc", label: "Giá tăng dần" },
          { value: "price_desc", label: "Giá giảm dần" },
        ]}
        placeholder="Mới nhất"
      />
      <Button fullWidth color="secondary" type="submit">
        Tìm kiếm
      </Button>
      <NextLink
        className="block text-center text-sm text-default-500 hover:underline"
        href="/du-an"
      >
        Xóa bộ lọc
      </NextLink>
    </form>
  );
}
