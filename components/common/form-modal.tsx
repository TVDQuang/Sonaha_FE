"use client";

import { Button } from "@heroui/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { FormEvent, ReactNode, useState } from "react";

interface FormModalProps {
  title: string;
  onClose: () => void;
  /** Resolves to true when the data was saved; the window then closes. */
  onSubmit: (data: FormData) => Promise<boolean>;
  submitLabel?: string;
  size?: "md" | "2xl" | "4xl";
  children: ReactNode;
}

/** Fields are read from the form, so inside only names and defaults are set. */
export default function FormModal({
  title,
  onClose,
  onSubmit,
  submitLabel = "Lưu",
  size = "2xl",
  children,
}: Readonly<FormModalProps>) {
  const [isBusy, setIsBusy] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    // A file input nobody touched still sends an empty file
    Array.from(data.entries()).forEach(([name, value]) => {
      if (value instanceof File && value.size === 0) data.delete(name);
    });

    setIsBusy(true);
    const isSaved = await onSubmit(data);

    setIsBusy(false);
    if (isSaved) onClose();
  };

  return (
    <Modal isOpen scrollBehavior="inside" size={size} onClose={onClose}>
      <ModalContent>
        <form
          className="flex min-h-0 flex-1 flex-col overflow-hidden"
          onSubmit={handleSubmit}
        >
          <ModalHeader>{title}</ModalHeader>
          <ModalBody>{children}</ModalBody>
          <ModalFooter>
            <Button variant="light" onPress={onClose}>
              Hủy
            </Button>
            <Button color="secondary" isLoading={isBusy} type="submit">
              {submitLabel}
            </Button>
          </ModalFooter>
        </form>
      </ModalContent>
    </Modal>
  );
}
