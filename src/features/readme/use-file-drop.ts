import { type DragEvent, useState } from "react";

const FILES = "Files";

export function useFileDrop(onFiles: (files: File[]) => void) {
  const [dropping, setDropping] = useState(false);

  const dropArea = {
    onDragOver(event: DragEvent) {
      if (!event.dataTransfer.types.includes(FILES)) return;
      event.preventDefault();
      setDropping(true);
    },
    onDragLeave({ currentTarget, relatedTarget }: DragEvent) {
      if (!currentTarget.contains(relatedTarget as Node | null))
        setDropping(false);
    },
    onDrop(event: DragEvent) {
      setDropping(false);
      const { files } = event.dataTransfer;
      if (files.length === 0) return;
      event.preventDefault();
      onFiles([...files]);
    },
  };

  return { dropping, dropArea };
}
