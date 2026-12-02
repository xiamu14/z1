"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ListBox,
  ListBoxItem,
  Size,
  Virtualizer,
  WaterfallLayout,
} from "react-aria-components";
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
        <div className="bg-primary-base h-full w-[4px] shrink-0 rounded-xl" />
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

export default function PostGallery() {
  const allCards = useMemo(() => {
    const posts: CardType[] = [...allPosts].sort(
      (a, b) => b.updateAt - a.updateAt
    );
    return posts;
  }, []);
  const [size, setSize] = useState<Size | undefined>(undefined);

  useEffect(() => {
    setTimeout(() => {
      setSize(new Size(220, 300));
    }, 100);
  }, []);

  return (
    <div className="scroll-smooth">
      <Virtualizer
        layout={WaterfallLayout}
        layoutOptions={{
          minItemSize: size,
          minSpace: new Size(8, 8),
          maxColumns: 4,
        }}
      >
        <ListBox
          aria-label="Virtualized waterfall layout"
          items={allCards}
          layout="grid"
          selectionMode="multiple"
        >
          {(item) => {
            const card = item;
            return (
              <ListBoxItem>
                {card ? (
                  <Link href={`/post/${card.id}`} key={card.id}>
                    <ItemContent data={card} />
                  </Link>
                ) : null}
              </ListBoxItem>
            );
          }}
        </ListBox>
      </Virtualizer>
    </div>
  );
}
