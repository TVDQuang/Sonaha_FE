"use client";

import { Button } from "@heroui/button";
import { Icon } from "@iconify/react";

interface IconButtonProps {
  label: string;
  icon: string;
  onPress: () => void;
  color?: "default" | "danger" | "success";
  isDisabled?: boolean;
}

export default function IconButton({
  label,
  icon,
  onPress,
  color = "default",
  isDisabled,
}: Readonly<IconButtonProps>) {
  return (
    <Button
      isIconOnly
      aria-label={label}
      color={color}
      isDisabled={isDisabled}
      size="sm"
      title={label}
      variant="light"
      onPress={onPress}
    >
      <Icon icon={icon} width={20} />
    </Button>
  );
}
