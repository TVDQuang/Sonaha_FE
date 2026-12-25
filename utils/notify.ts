import { addToast } from "@heroui/toast";

/** The message the API sent, or a general one when there is none. */
export function getErrorMessage(error: unknown): string {
  const message = (error as { data?: { message?: string | string[] } })?.data
    ?.message;

  return (
    [message].flat().filter(Boolean).join(". ") ||
    "Có lỗi xảy ra, vui lòng thử lại"
  );
}

/**
 * Waits for a request and shows how it ended. Resolves to true on success:
 *
 *   const isSaved = await notifyResult(save(data).unwrap(), "Đã lưu");
 */
export async function notifyResult(
  request: Promise<unknown>,
  success: string,
): Promise<boolean> {
  try {
    await request;
    addToast({ title: "Thông Báo", description: success, color: "success" });

    return true;
  } catch (error) {
    addToast({
      title: "Lỗi",
      description: getErrorMessage(error),
      color: "danger",
    });

    return false;
  }
}
