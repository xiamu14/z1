import PostGallery from "@/components/post-gallery";
import { Center, VStack } from "@/components/ui/layouts";

export default function Home() {
  return (
    <Center className="w-full">
      <VStack className="my-[80px] w-[82%] max-w-[980px] min-w-[800px] flex-col items-center bg-white sm:my-[60px]">
        <div className="w-full">
          <h4 className="text-title-h4 mb-[20px] px-4">All Articles</h4>
          {/* <Posts /> */}
          <PostGallery />
        </div>
      </VStack>
    </Center>
  );
}
