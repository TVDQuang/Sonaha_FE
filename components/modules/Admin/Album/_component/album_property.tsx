"use client";

import { Button } from "@heroui/button";
import { Image } from "@heroui/image";
import { Modal, ModalBody, ModalContent, ModalHeader } from "@heroui/modal";
import { FormEvent, useState } from "react";

import IconButton from "@/components/common/Admin/icon-button";
import { TextField } from "@/components/common/form-field";
import QueryState from "@/components/common/query-state";
import {
  useCreateImgMutation,
  useCreateVideoMutation,
  useDeleteAlbumMutation,
  useDeleteMediaMutation,
} from "@/store/queries/album";
import { useGetDetailPropertiesQuery } from "@/store/queries/proprities";
import { isVideo } from "@/utils/media";
import { notifyResult } from "@/utils/notify";

interface UploadFormProps {
  label: string;
  name: string;
  accept: string;
  multiple?: boolean;
  onUpload: (body: FormData) => Promise<boolean>;
}

const UploadForm = ({ onUpload, ...input }: UploadFormProps) => {
  const [isBusy, setIsBusy] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    setIsBusy(true);
    if (await onUpload(new FormData(form))) form.reset();
    setIsBusy(false);
  };

  return (
    <form className="flex items-end gap-2" onSubmit={handleSubmit}>
      <TextField required className="flex-1" type="file" {...input} />
      <Button color="secondary" isLoading={isBusy} type="submit">
        Tải lên
      </Button>
    </form>
  );
};

interface AlbumPropertyProps {
  propertyId: number;
  onClose: () => void;
}

export default function AlbumProperty({
  propertyId,
  onClose,
}: Readonly<AlbumPropertyProps>) {
  const { data, isLoading, error } = useGetDetailPropertiesQuery(propertyId);
  const [createImg] = useCreateImgMutation();
  const [createVideo] = useCreateVideoMutation();
  const [deleteMedia] = useDeleteMediaMutation();
  const [deleteAlbum, { isLoading: isDeleting }] = useDeleteAlbumMutation();

  const property = data?.detailProperty;
  const media = property?.property_images ?? [];

  const handleDelete = (imageId: number) => {
    if (window.confirm("Xóa ảnh hoặc video này?")) {
      notifyResult(deleteMedia(imageId).unwrap(), "Xóa thành công");
    }
  };

  const handleDeleteAll = () => {
    if (window.confirm(`Xóa cả ${media.length} ảnh và video của dự án này?`)) {
      notifyResult(deleteAlbum(propertyId).unwrap(), "Xóa album thành công");
    }
  };

  return (
    <Modal isOpen scrollBehavior="inside" size="4xl" onClose={onClose}>
      <ModalContent>
        <ModalHeader>Album: {property?.name}</ModalHeader>
        <ModalBody className="pb-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <UploadForm
              multiple
              accept="image/*"
              label="Thêm ảnh"
              name="img"
              onUpload={(body) =>
                notifyResult(
                  createImg({ id: propertyId, body }).unwrap(),
                  "Tải ảnh lên thành công",
                )
              }
            />
            <UploadForm
              accept="video/*"
              label="Thêm video"
              name="video"
              onUpload={(body) =>
                notifyResult(
                  createVideo({ id: propertyId, body }).unwrap(),
                  "Tải video lên thành công",
                )
              }
            />
          </div>

          <QueryState
            emptyText="Không có ảnh hoặc video nào"
            error={error}
            isEmpty={media.length === 0}
            isLoading={isLoading}
          />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {media.map((item) => (
              <div key={item.image_id} className="relative">
                {isVideo(item.image_url) ? (
                  <video
                    controls
                    className="h-40 w-full rounded-lg bg-black object-contain"
                    src={item.image_url}
                  >
                    <track default kind="captions" label="Captions" />
                  </video>
                ) : (
                  <Image
                    removeWrapper
                    alt={`Ảnh ${item.image_id}`}
                    className="h-40 w-full rounded-lg object-cover"
                    src={item.image_url}
                  />
                )}
                <div className="absolute right-1 top-1 rounded-lg bg-background/80">
                  <IconButton
                    color="danger"
                    icon="mdi:trash-can"
                    label="Xóa"
                    onPress={() => handleDelete(item.image_id)}
                  />
                </div>
              </div>
            ))}
          </div>
          {media.length > 0 && (
            <Button
              className="self-start"
              color="danger"
              isLoading={isDeleting}
              variant="bordered"
              onPress={handleDeleteAll}
            >
              Xóa toàn bộ album
            </Button>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
