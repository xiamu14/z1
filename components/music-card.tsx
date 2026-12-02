import {
  RiPauseFill,
  RiPlayFill,
  RiSkipBackFill,
  RiSkipForwardFill,
} from "@remixicon/react";
import Image from "next/image";
import { useCallback } from "react";
import { tracks } from "@/data/tracks";
import { useMusicPlayer } from "@/libs/music-player/use-music-player";
import { cn } from "@/utils/cn";
import { Center, HStack, VStack } from "./ui/layouts";
import * as ProgressBar from "./ui/progress-bar";
export default function MusicCard() {
  const { currentTrack, isPlaying, play, pause, next, prev, progressPercent } =
    useMusicPlayer({
      tracks,
      config: { loop: false },
    });

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, pause, play]);

  return (
    <div className="cursor-default p-[8px]">
      <VStack className="cursor-pointer items-center rounded-[10px] border bg-white p-[12px]">
        <Center className="relative mb-[20px] h-[120px] w-full overflow-hidden rounded-[6px]">
          <Image
            alt="music poster"
            fill
            src={currentTrack.cover}
            style={{
              objectFit: "cover", // 裁剪四周
              objectPosition: "center", // 居中裁剪
            }}
          />
        </Center>
        <h6 className="text-static-black mb-[20px] font-bold">
          {currentTrack.title}
        </h6>
        <Center className="mb-[10px]">
          <HStack className="items-center justify-center gap-[16px]">
            <RiSkipBackFill color="#292929" onClick={prev} />
            <Center
              className="h-[30px] w-[30px] rounded-full bg-gray-800"
              onClick={handleTogglePlay}
            >
              {isPlaying ? (
                <RiPauseFill color="white" size={18} />
              ) : (
                <RiPlayFill color="white" size={18} />
              )}
            </Center>
            <RiSkipForwardFill color="#292929" onClick={next} />
          </HStack>
        </Center>
        <Center className={cn("mt-[10px] w-[80%] pb-[20px]")}>
          <ProgressBar.Root
            className="overflow-hidden"
            extraClassName="bg-[#292929]"
            max={100}
            value={progressPercent}
          />
        </Center>
      </VStack>
    </div>
  );
}
