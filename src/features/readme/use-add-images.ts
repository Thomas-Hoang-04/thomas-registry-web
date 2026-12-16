import { useIsMutating, useMutation } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { editErrorKey } from "@/lib/errors";
import { addReadmeImage } from "./api";

type Upload = { area: HTMLTextAreaElement; file: File; placeholder: string };

function write(
  area: HTMLTextAreaElement,
  text: string,
  start: number,
  end: number,
  caret: SelectionMode,
) {
  area.setRangeText(text, start, end, caret);
  area.dispatchEvent(new Event("input", { bubbles: true }));
}

function swap({ area, placeholder }: Upload, text: string) {
  const start = area.value.indexOf(placeholder);
  if (start >= 0)
    write(area, text, start, start + placeholder.length, "preserve");
}

export function useAddImages(name: string) {
  const t = useTranslations();
  const mutationKey = ["readme-images", name];
  const upload = useMutation({
    mutationKey,
    mutationFn: ({ file }: Upload) => addReadmeImage(name, file),
    onSuccess: ({ url }, image) => swap(image, `![${image.file.name}](${url})`),
    onError: (error, image) => {
      swap(image, "");
      toast.error(t(`error.${editErrorKey(error)}`));
    },
  });

  function addImages(area: HTMLTextAreaElement, files: File[]) {
    for (const file of files) {
      const placeholder = `![${t("readme.uploading", { name: file.name })}]()`;
      write(area, placeholder, area.selectionStart, area.selectionEnd, "end");
      upload.mutate({ area, file, placeholder });
    }
  }

  return { addImages, uploading: useIsMutating({ mutationKey }) > 0 };
}
