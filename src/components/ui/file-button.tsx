import type { LucideIcon } from "lucide-react";
import { type ComponentProps, useRef } from "react";
import { Button } from "./button";

type FileButtonProps = Pick<
  ComponentProps<typeof Button>,
  "variant" | "size"
> & {
  icon: LucideIcon;
  label: string;
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
};

export function FileButton({
  icon: Icon,
  label,
  accept,
  multiple,
  onFiles,
  ...button
}: FileButtonProps) {
  const input = useRef<HTMLInputElement>(null);

  return (
    <>
      <Button {...button} onClick={() => input.current?.click()}>
        <Icon aria-hidden />
        {label}
      </Button>
      <input
        ref={input}
        type="file"
        hidden
        accept={accept}
        multiple={multiple}
        onChange={({ target }) => {
          onFiles([...(target.files ?? [])]);
          target.value = "";
        }}
      />
    </>
  );
}
