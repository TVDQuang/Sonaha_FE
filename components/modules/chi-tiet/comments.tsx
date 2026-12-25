"use client";

import { Button } from "@heroui/button";
import { User as UserDisplay } from "@heroui/user";
import { FormEvent, useState } from "react";

import QueryState from "@/components/common/query-state";
import { STAFF, USER_ROLES } from "@/constants";
import {
  useCreateCommentMutation,
  useDeleteCommentMutation,
  useGetCommentsQuery,
  useReplyCommentMutation,
} from "@/store/queries/comment";
import { PropertyComment, User } from "@/types";
import { formatDateTime } from "@/utils/format";
import { notifyResult } from "@/utils/notify";
import { useAppSelector } from "@/utils/redux";

interface CommentFormProps {
  placeholder: string;
  onSend: (comment: string) => Promise<boolean>;
}

const CommentForm = ({ placeholder, onSend }: CommentFormProps) => {
  const [text, setText] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setIsBusy(true);
    const isSent = await onSend(text.trim());

    setIsBusy(false);
    if (isSent) setText("");
  };

  return (
    <form className="flex items-end gap-2" onSubmit={handleSubmit}>
      <textarea
        aria-label={placeholder}
        className="flex-1 rounded-lg border border-default-300 bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        maxLength={2000}
        placeholder={placeholder}
        rows={2}
        value={text}
        onChange={(event) => setText(event.target.value)}
      />
      <Button
        color="secondary"
        isDisabled={!text.trim()}
        isLoading={isBusy}
        type="submit"
      >
        Gửi
      </Button>
    </form>
  );
};

interface CommentItemProps {
  comment: PropertyComment;
  user?: User;
}

const CommentItem = ({ comment, user }: CommentItemProps) => {
  const [isReplying, setIsReplying] = useState(false);
  const [reply] = useReplyCommentMutation();
  const [remove] = useDeleteCommentMutation();

  const author = comment.users;
  const canDelete =
    !!user &&
    (user.user_id === comment.user_id || STAFF.includes(user.role_name));

  const handleReply = async (text: string) => {
    const isSent = await notifyResult(
      reply({ id: comment.comment_id, comment: text }).unwrap(),
      "Đã gửi trả lời",
    );

    if (isSent) setIsReplying(false);

    return isSent;
  };

  const handleDelete = () => {
    if (window.confirm("Xóa bình luận này cùng các trả lời?")) {
      notifyResult(remove(comment.comment_id).unwrap(), "Đã xóa bình luận");
    }
  };

  return (
    <li className="space-y-3">
      <UserDisplay
        avatarProps={{ src: author.avartar_url ?? undefined, size: "sm" }}
        description={formatDateTime(comment.created_at)}
        name={
          author.role_name === "user"
            ? author.name
            : `${author.name} (${USER_ROLES[author.role_name]})`
        }
      />
      <p className="whitespace-pre-line break-words">{comment.comment_text}</p>
      <div className="flex gap-4 text-sm text-default-500">
        {user && (
          <button
            className="hover:underline"
            onClick={() => setIsReplying(!isReplying)}
          >
            Trả lời
          </button>
        )}
        {canDelete && (
          <button className="hover:underline" onClick={handleDelete}>
            Xóa
          </button>
        )}
      </div>
      {isReplying && (
        <CommentForm
          placeholder={`Trả lời ${author.name}`}
          onSend={handleReply}
        />
      )}
      {comment.replies.length > 0 && (
        <ul className="space-y-4 border-l border-default-200 pl-4 md:pl-8">
          {comment.replies.map((item) => (
            <CommentItem key={item.comment_id} comment={item} user={user} />
          ))}
        </ul>
      )}
    </li>
  );
};

export default function Comments({
  propertyId,
}: Readonly<{ propertyId: number }>) {
  const user = useAppSelector((state) => state.auth.user as User | undefined);
  const { data, isLoading, error } = useGetCommentsQuery(propertyId);
  const [create] = useCreateCommentMutation();

  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold">Bình luận</h2>
      {user ? (
        <CommentForm
          placeholder="Viết bình luận hoặc câu hỏi"
          onSend={(comment) =>
            notifyResult(
              create({ id: propertyId, comment }).unwrap(),
              "Đã gửi bình luận",
            )
          }
        />
      ) : (
        <p className="text-default-500">Đăng nhập để bình luận</p>
      )}
      <QueryState
        emptyText="Chưa có bình luận nào"
        error={error}
        isEmpty={data?.data.length === 0}
        isLoading={isLoading}
      />
      <ul className="space-y-6">
        {data?.data.map((comment) => (
          <CommentItem key={comment.comment_id} comment={comment} user={user} />
        ))}
      </ul>
    </section>
  );
}
