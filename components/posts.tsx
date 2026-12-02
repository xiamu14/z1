"use client";
import { VirtuosoMasonry } from "@virtuoso.dev/masonry";
import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import type { PostType } from "@/.content";
import { allPosts } from "@/.content";
import { Divider } from "./ui/divider";
import { Box, HStack, VStack } from "./ui/layouts";

type CardType = PostType & { type?: "music" | "post" | "video" };

console.log("[allPosts]", allPosts.length);

const ItemContent: React.FC<{ data: PostType }> = ({ data }) => (
  <div className="p-[6px]">
    <VStack className="cursor-pointer rounded-[10px] border bg-white p-[16px] hover:shadow-[rgba(149,157,165,0.2)_0px_8px_24px]">
      <HStack className="h-[18px] items-center gap-[10px]">
        <div className="bg-primary-base h-full w-[4px] rounded-xl" />
        <h3 className="text-static-black truncate font-bold">
          {data.frontMatter.title}
        </h3>
      </HStack>
      <Divider className="mt-[12px] mb-[10px]" />
      <Box>{data.frontMatter.description ?? ""}</Box>

      {data.frontMatter.cover ? (
        <Box className="mt-[10px] overflow-hidden rounded-[4px]">
          <Image
            alt="picture"
            height={300}
            src={data.frontMatter.cover}
            width={500}
          />
        </Box>
      ) : null}
    </VStack>
  </div>
);

const MasonryItemContent = ({ data: card }: { data: CardType }) =>
  card ? (
    <Link href={`/post/${card.id}`} key={card.id}>
      <ItemContent data={card} />
    </Link>
  ) : null;

export function Posts() {
  const allCards = useMemo(() => {
    const posts: CardType[] = [...allPosts].sort(
      (a, b) => b.updateAt - a.updateAt
    );
    return posts;
  }, []);

  return (
    <div className="scroll-smooth">
      <VirtuosoMasonry
        columnCount={3}
        data={allCards}
        ItemContent={MasonryItemContent}
        initialItemCount={allCards.length}
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          overflow: "visible",
        }}
      />
    </div>
  );
}
