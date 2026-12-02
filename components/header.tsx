"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Button from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { Center, HStack, VStack } from "./ui/layouts";

export default function Header() {
  const pathname = usePathname();
  const isShowSlogan = !pathname.includes("/post/");
  return (
    <VStack className="header-box h-[360px] w-full justify-center gap-[20px] rounded-[6px] bg-[#fafafa] sm:h-[300px]">
      <Center>
        <header className="shadow-regular-sm flex h-[58px] w-[80%] max-w-[820px] min-w-[600px] items-center justify-between rounded-[12px] bg-white p-[20px]">
          <Link
            className="text-label-md text-text-strong-950 flex items-center gap-2"
            href="/"
          >
            <HStack className="items-center gap-[10px]">
              <Image
                alt=""
                className="size-9 h-[30px] w-[30px] object-contain"
                height={30}
                src="/images/logo.svg"
                width={30}
              />
              <h2 className="text-[20px] font-bold sm:text-[18px]">Zen1</h2>
            </HStack>
          </Link>
          <Center className="gap-[30px]">
            <Button.Root mode="ghost" variant="neutral">
              <Link href="/">Home</Link>
            </Button.Root>
            <Button.Root mode="ghost" variant="neutral">
              Category
            </Button.Root>
            <Button.Root mode="ghost" variant="neutral">
              Tools
            </Button.Root>
          </Center>
          <Button.Root
            className="h-[30px] rounded-[4px]"
            mode="lighter"
            variant="primary"
          >
            NewsLetter
          </Button.Root>
        </header>
      </Center>

      <Center className={cn({ "opacity-0": !isShowSlogan })}>
        <h1 className="text-title-h2 mt-[20px]">Inspiration and Creativity</h1>
      </Center>
      <Center className={cn({ "opacity-0": !isShowSlogan })}>
        <p className="text-paragraph-md">
          {"“100 life experience, endless inspiration and creativity”"}
        </p>
      </Center>
    </VStack>
  );
}
