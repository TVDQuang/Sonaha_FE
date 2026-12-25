"use client";

import { useState } from "react";

import { TextField } from "@/components/common/form-field";
import FormModal from "@/components/common/form-modal";
import {
  useRegisterMutation,
  useResetPasswordMutation,
  useSendResetMailMutation,
  useUpdateProfileMutation,
} from "@/store/queries/auth";
import { User } from "@/types";
import { notifyResult } from "@/utils/notify";

interface DialogProps {
  onClose: () => void;
}

const PasswordField = ({
  label,
  required = true,
}: {
  label: string;
  required?: boolean;
}) => (
  <TextField
    autoComplete="new-password"
    label={label}
    minLength={6}
    name="password"
    required={required}
    type="password"
  />
);

export function RegisterDialog({ onClose }: Readonly<DialogProps>) {
  const [register] = useRegisterMutation();

  return (
    <FormModal
      size="md"
      submitLabel="Đăng ký"
      title="Đăng ký tài khoản"
      onClose={onClose}
      onSubmit={(body) =>
        notifyResult(
          register(body).unwrap(),
          "Đăng ký thành công, mời bạn đăng nhập",
        )
      }
    >
      <TextField required label="Họ tên" maxLength={50} name="name" />
      <TextField
        required
        label="Email"
        maxLength={50}
        name="email"
        type="email"
      />
      <TextField label="Điện thoại" name="phone" type="tel" />
      <PasswordField label="Mật khẩu (ít nhất 6 ký tự)" />
      <TextField accept="image/*" label="Ảnh đại diện" name="img" type="file" />
    </FormModal>
  );
}

export function ForgotPasswordDialog({ onClose }: Readonly<DialogProps>) {
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [sendMail] = useSendResetMailMutation();
  const [resetPassword] = useResetPasswordMutation();

  const handleSend = async (form: FormData) => {
    const isSent = await notifyResult(
      sendMail({ email: form.get("email") as string }).unwrap(),
      "Nếu email có trong hệ thống, mã đã được gửi",
    );

    if (isSent) setIsCodeSent(true);

    // Stays open for the second step
    return false;
  };

  const handleReset = (form: FormData) =>
    notifyResult(
      resetPassword({
        reset_token: (form.get("reset_token") as string).trim(),
        password: form.get("password") as string,
      }).unwrap(),
      "Đổi mật khẩu thành công, mời bạn đăng nhập",
    );

  return (
    <FormModal
      size="md"
      submitLabel={isCodeSent ? "Đổi mật khẩu" : "Gửi mã"}
      title="Quên mật khẩu"
      onClose={onClose}
      onSubmit={isCodeSent ? handleReset : handleSend}
    >
      {isCodeSent ? (
        <>
          <p className="text-default-500">
            Mã trong email có hiệu lực 15 phút.
          </p>
          <TextField
            key="reset_token"
            required
            autoComplete="one-time-code"
            label="Mã xác nhận"
            name="reset_token"
          />
          <PasswordField label="Mật khẩu mới (ít nhất 6 ký tự)" />
        </>
      ) : (
        <TextField
          key="email"
          required
          label="Email"
          name="email"
          type="email"
        />
      )}
    </FormModal>
  );
}

export function ProfileDialog({
  user,
  onClose,
}: Readonly<DialogProps & { user: User }>) {
  const [updateProfile] = useUpdateProfileMutation();

  const handleSubmit = (body: FormData) => {
    if (!body.get("password")) body.delete("password");

    return notifyResult(
      updateProfile(body).unwrap(),
      "Cập nhật hồ sơ thành công",
    );
  };

  return (
    <FormModal
      size="md"
      title="Hồ sơ của bạn"
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <TextField
        required
        defaultValue={user.name}
        label="Họ tên"
        maxLength={50}
        name="full_name"
      />
      <TextField
        defaultValue={user.phone ?? undefined}
        label="Điện thoại"
        name="phone_number"
        type="tel"
      />
      <PasswordField
        label="Mật khẩu mới (để trống nếu giữ nguyên)"
        required={false}
      />
      <TextField accept="image/*" label="Ảnh đại diện" name="img" type="file" />
    </FormModal>
  );
}
