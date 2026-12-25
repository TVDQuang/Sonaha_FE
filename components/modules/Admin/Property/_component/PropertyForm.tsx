"use client";

import { skipToken } from "@reduxjs/toolkit/query/react";
import { useState } from "react";

import {
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/common/form-field";
import FormModal from "@/components/common/form-modal";
import { DIRECTIONS, PROPERTY_STATUS, toOptions } from "@/constants";
import {
  useCreateProprityMutation,
  useUpdatePropertyMutation,
} from "@/store/queries/proprities";
import {
  useGetDistrictsQuery,
  useGetProvinceQuery,
  useGetWardsQuery,
} from "@/store/queries/province";
import { useGetTypePropertiesQuery } from "@/store/queries/type-properties";
import { Province } from "@/types";
import { PropertyType } from "@/types/admin/proprity-type";
import { notifyResult } from "@/utils/notify";

interface PropertyFormProps {
  /** Left out when creating. */
  property?: PropertyType;
  onClose: () => void;
}

const names = (places?: Province[]) => places?.map((place) => place.name) ?? [];
const codeOf = (places: Province[] | undefined, name: string) =>
  places?.find((place) => place.name === name)?.code ?? skipToken;

export default function PropertyForm({
  property,
  onClose,
}: Readonly<PropertyFormProps>) {
  const [province, setProvince] = useState(property?.province ?? "");
  const [district, setDistrict] = useState(property?.district ?? "");

  const { data: types } = useGetTypePropertiesQuery();
  const { data: provinces } = useGetProvinceQuery();
  const { currentData: districts } = useGetDistrictsQuery(
    codeOf(provinces, province),
  );
  const { currentData: wards } = useGetWardsQuery(codeOf(districts, district));

  const [create] = useCreateProprityMutation();
  const [update] = useUpdatePropertyMutation();

  const handleSubmit = (body: FormData) =>
    property
      ? notifyResult(
          update({ id: property.property_id, body }).unwrap(),
          "Lưu dự án thành công",
        )
      : notifyResult(create(body).unwrap(), "Thêm mới dự án thành công");

  return (
    <FormModal
      size="4xl"
      title={property ? "Sửa dự án" : "Thêm dự án"}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          required
          className="sm:col-span-2"
          defaultValue={property?.name}
          label="Tên dự án"
          maxLength={255}
          name="name"
        />
        <SelectField
          // Types arrive after the first render; a new key applies the default
          key={types ? "ready" : "loading"}
          required
          defaultValue={property?.type_propertiesID}
          label="Loại dự án"
          name="type_propertiesID"
          options={(types ?? []).map((type) => ({
            value: type.typePropertiesId,
            label: type.typePropertiesName,
          }))}
        />
        <SelectField
          required
          defaultValue={property?.status ?? "available"}
          label="Trạng thái"
          name="status"
          options={toOptions(PROPERTY_STATUS)}
        />
        <TextField
          defaultValue={property?.price ?? undefined}
          label="Giá (VND)"
          min={0}
          name="price"
          placeholder="Để trống: Liên hệ"
          type="number"
        />
        <TextField
          required
          defaultValue={property?.area}
          label="Diện tích (m²)"
          name="area"
        />
        <TextField
          required
          label="Tỉnh/Thành phố"
          name="province"
          suggestions={names(provinces)}
          value={province}
          onChange={(e) => setProvince(e.target.value)}
        />
        <TextField
          required
          label="Quận/Huyện"
          name="district"
          suggestions={names(districts)}
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
        />
        <TextField
          required
          defaultValue={property?.ward}
          label="Phường/Xã"
          name="ward"
          suggestions={names(wards)}
        />
        <TextField
          required
          defaultValue={property?.house_number}
          label="Địa chỉ cụ thể"
          maxLength={50}
          name="house_number"
        />
        <SelectField
          defaultValue={property?.house_direction ?? ""}
          label="Hướng nhà"
          name="house_direction"
          options={toOptions(DIRECTIONS)}
        />
        <SelectField
          defaultValue={property?.balcony_direction ?? ""}
          label="Hướng ban công"
          name="balcony_direction"
          options={toOptions(DIRECTIONS)}
        />
        <TextField
          defaultValue={property?.number_of_bedrooms ?? undefined}
          label="Số phòng ngủ"
          min={0}
          name="number_of_bedrooms"
          type="number"
        />
        <TextField
          defaultValue={property?.number_of_bathrooms ?? undefined}
          label="Số phòng tắm"
          min={0}
          name="number_of_bathrooms"
          type="number"
        />
        <TextField
          defaultValue={property?.legal_status ?? undefined}
          label="Giấy tờ pháp lý"
          name="legal_status"
          suggestions={["Có sổ đỏ", "Không có sổ đỏ"]}
        />
        <TextField
          defaultValue={property?.furniture ?? undefined}
          label="Nội thất"
          name="furniture"
          suggestions={["Đầy đủ nội thất", "Trang trí", "Chưa nội thất"]}
        />
        <TextAreaField
          defaultValue={property?.road_surface ?? undefined}
          label="Mặt đường"
          maxLength={255}
          name="road_surface"
          rows={2}
        />
        <TextField
          accept="image/*"
          label={property ? "Đổi ảnh đại diện" : "Ảnh đại diện"}
          name="img"
          required={!property}
          type="file"
        />
      </div>
    </FormModal>
  );
}
