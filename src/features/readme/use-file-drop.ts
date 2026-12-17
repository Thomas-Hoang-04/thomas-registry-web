import { type DOMAttributes, useState } from "react";

const FILES = "Files";

export function useFileDrop(onFiles: (files: File[]) => void) {
  const [dropping, setDropping] = useState(false);

  const dropArea: DOMAttributes<HTMLElement> = {
    onDragOver(event) {
      if (!event.dataTransfer.types.includes(FILES)) return;
      event.preventDefault();
      setDropping(true);
    },
    onDragLeave({ currentTarget, relatedTarget }) {
      if (!currentTarget.contains(relatedTarget as Node | null))
        setDropping(false);
    },
    onDrop(event) {
      setDropping(false);
      const { files } = event.dataTransfer;
      if (files.length === 0) return;
      event.preventDefault();
      onFiles([...files]);
    },
  };

  return { dropping, dropArea };
}
