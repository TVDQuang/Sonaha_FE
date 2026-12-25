"use client";

import { TextAreaField, TextField } from "@/components/common/form-field";
import FormModal from "@/components/common/form-modal";
import {
  useCreateArticleMutation,
  useUpdateArticleMutation,
} from "@/store/queries/article";
import { Article, ArticleKind } from "@/types";
import { notifyResult } from "@/utils/notify";

interface ArticleFormProps {
  kind: ArticleKind;
  article?: Article;
  onClose: () => void;
}

const RecruitmentFields = ({ article }: { article?: Article }) => (
  <>
    <TextAreaField
      required
      defaultValue={article?.description}
      label="Mô tả công việc"
      name="description"
      rows={6}
    />
    <TextAreaField
      defaultValue={article?.requirements ?? undefined}
      label="Yêu cầu công việc"
      name="requirements"
    />
    <div className="grid gap-4 sm:grid-cols-3">
      <TextField
        defaultValue={article?.location ?? undefined}
        label="Địa điểm"
        maxLength={255}
        name="location"
      />
      <TextField
        defaultValue={article?.salary ?? undefined}
        label="Mức lương"
        maxLength={255}
        name="salary"
      />
      <TextField
        defaultValue={article?.deadline?.slice(0, 10)}
        label="Hạn nộp hồ sơ"
        name="deadline"
        type="date"
      />
    </div>
  </>
);

export default function ArticleForm({
  kind,
  article,
  onClose,
}: Readonly<ArticleFormProps>) {
  const [create] = useCreateArticleMutation();
  const [update] = useUpdateArticleMutation();

  const handleSubmit = (body: FormData) => {
    const deadline = body.get("deadline");

    // Open until the end of that day in Vietnam
    if (deadline) body.set("deadline", `${deadline}T23:59:59+07:00`);

    return notifyResult(
      article
        ? update({ kind, id: article.id, body }).unwrap()
        : create({ kind, body }).unwrap(),
      "Lưu bài thành công",
    );
  };

  return (
    <FormModal
      size="4xl"
      title={article ? "Sửa bài" : "Thêm bài"}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <TextField
        required
        defaultValue={article?.title}
        label="Tiêu đề"
        maxLength={255}
        name="title"
      />
      {kind === "recruitment" ? (
        <RecruitmentFields article={article} />
      ) : (
        <>
          {kind === "news" && (
            <TextAreaField
              defaultValue={article?.summary ?? undefined}
              label="Tóm tắt"
              name="summary"
              rows={2}
            />
          )}
          <TextAreaField
            required
            defaultValue={article?.content}
            label="Nội dung"
            name="content"
            rows={12}
          />
          <TextField
            accept="image/*"
            label="Ảnh đại diện"
            name="img"
            type="file"
          />
        </>
      )}
    </FormModal>
  );
}
