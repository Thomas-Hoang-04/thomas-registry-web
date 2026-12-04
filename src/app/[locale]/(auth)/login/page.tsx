import { Container } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { LanguageButton } from "@/components/layout/language-button";
import { ThemeMenu } from "@/components/layout/theme-menu";
import { Card } from "@/components/ui/card";
import { LoginForm } from "@/features/auth/login-form";

export default async function Login({
  searchParams,
}: PageProps<"/[locale]/login">) {
  const { signedOut } = await searchParams;
  const t = await getTranslations();

  return (
    <div className="auth relative flex min-h-screen items-center justify-center overflow-hidden p-6">
      <div className="absolute top-4 right-4 z-2 flex gap-1.5">
        <LanguageButton className="h-8" />
        <ThemeMenu className="size-9" />
      </div>
      <main className="relative z-1 w-full max-w-105">
        <Card className="flex flex-col gap-6 p-8">
          <div className="flex flex-col items-center gap-2.5 text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Container aria-hidden className="size-6.5" />
            </div>
            <h1 className="font-bold text-[22px] tracking-[-0.01em]">
              {t("auth.title")}
            </h1>
            <span className="text-[13px] text-muted-foreground">
              {t("app.name")}
            </span>
          </div>
          <LoginForm signedOut={signedOut !== undefined} />
        </Card>
      </main>
    </div>
  );
}
