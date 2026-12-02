"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { allPosts } from "@/.content";
import { Box, Center, VStack } from "@/components/ui/layouts";

export default function Post() {
  const { slug } = useParams();
  const contentRef = useRef<HTMLDivElement>(null);
  const currentPost = allPosts.find((p) => p.id === slug);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) {
      return;
    }

    const handleClick = (event: MouseEvent) => {
      let node = event.target as HTMLElement | null;
      while (node && node !== container) {
        if (
          node.tagName &&
          ["code", "pre"].includes(node.tagName.toLowerCase())
        ) {
          const text = node.textContent;
          if (text) {
            navigator.clipboard.writeText(text);
          }
          break;
        }
        node = node.parentElement;
      }
    };

    container.addEventListener("click", handleClick);
    return () => {
      container.removeEventListener("click", handleClick);
    };
  }, []);

  if (!currentPost) {
    return null;
  }

  return (
    <Center className="post-box w-full">
      <VStack className="relative top-[-140px] w-[76%] max-w-[780px] min-w-[600px] items-center">
        {currentPost.frontMatter.cover ? (
          <Box className="relative h-[320px] w-full overflow-hidden rounded-[15px]">
            <Image
              alt="post cover"
              className="post-cover object-cover"
              fill
              sizes="(max-width: 780px) 76vw, 780px"
              src={currentPost.frontMatter.cover}
            />
          </Box>
        ) : null}
        <VStack className="mt-[10px] px-[12px] py-[20px]">
          <h1 className="text-[1.5rem] font-bold text-[#333]">
            {currentPost.frontMatter.title}
          </h1>
        </VStack>
        <div
          className="post-content text-paragraph-sm text-text-sub-600 w-full px-[10px]"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: Static markdown HTML generated at build time
          dangerouslySetInnerHTML={{
            __html: currentPost.content ?? "",
          }}
          ref={contentRef}
        />
      </VStack>
    </Center>
  );
}
