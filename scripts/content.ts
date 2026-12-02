import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { consola } from "consola";
import yaml from "js-yaml";
import { parseMarkdown } from "./parse-markdown";
import { md5Nanoid } from "./utils";

interface FrontMatter {
  description?: string;
  title: string;
}

interface FileMeta {
  content: string;
  fileName: string;
  filePath: string;
  frontMatter: FrontMatter;
  id: string;
  md5: string;
  subject: string[];
  updateAt: number;
}

const FRONT_MATTER_REGEX = /---(?<frontMatter>.*?)---/gsu;

function collectMarkdownFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { recursive: true, withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".md"))
    .map((entry) => path.join(entry.parentPath, entry.name));
}

async function getFile({ history }: { history: string[] }) {
  const files = collectMarkdownFiles("posts");
  console.log("files", files);
  const newHistory: string[] = [];
  const pendingFiles: {
    content: string;
    file: string;
    filePath: string;
    frontMatter: FrontMatter;
    md5: string;
    shortMd5: string;
    updateAt: number;
  }[] = [];

  for (const file of files) {
    const filePath = path.join(process.cwd(), file);
    const content = fs.readFileSync(filePath, { encoding: "utf-8" });
    const fileState = fs.statSync(filePath);
    const updateAt = fileState.mtimeMs;

    FRONT_MATTER_REGEX.lastIndex = 0;
    const frontMeta = FRONT_MATTER_REGEX.exec(content);
    let frontMatter: FrontMatter | undefined;
    if (frontMeta?.groups?.frontMatter) {
      frontMatter = yaml.load(frontMeta.groups.frontMatter) as FrontMatter;
    }

    if (!frontMatter?.title) {
      consola.error(
        `Error: Missing title in front matter for file: ${filePath}`
      );
      continue;
    }

    const shortMd5 = md5Nanoid(frontMatter.title, 6);
    const md5 = crypto.createHash("md5").update(content).digest("hex");
    newHistory.push(md5);
    if (history.includes(md5)) {
      continue;
    }

    pendingFiles.push({
      content,
      file,
      filePath,
      frontMatter,
      md5,
      shortMd5,
      updateAt,
    });
  }

  const fileMetaList: FileMeta[] = await Promise.all(
    pendingFiles.map(async (item) => {
      const parsedContent = await parseMarkdown(item.content);
      const fileName = path.basename(
        item.filePath,
        path.extname(item.filePath)
      );
      const subject = item.file
        .split("/")
        .slice(0, -1)
        .filter((segment) => segment !== "posts");

      return {
        filePath: item.filePath,
        content: parsedContent,
        fileName,
        subject,
        md5: item.md5,
        id: item.shortMd5,
        frontMatter: item.frontMatter,
        updateAt: item.updateAt,
      };
    })
  );

  return { fileMetaList, newHistory };
}

async function getHistory(): Promise<string[]> {
  const historyFile = path.join(process.cwd(), ".content/history.ts");
  if (!fs.existsSync(historyFile)) {
    return [];
  }
  const history = await import(historyFile);
  return history.default as string[];
}

async function main() {
  const contentDir = path.join(process.cwd(), ".content");
  if (!fs.existsSync(contentDir)) {
    fs.mkdirSync(contentDir, { recursive: true });
  }
  const history = await getHistory();
  const { fileMetaList, newHistory } = await getFile({ history });
  if (fileMetaList.length === 0) {
    consola.success("no post updates");
    return;
  }

  consola.info(`${fileMetaList.length} posts to be updated`);
  console.log(
    JSON.stringify(
      fileMetaList.map((item) => item.frontMatter),
      null,
      2
    )
  );

  const historyFile = path.join(process.cwd(), ".content/history.ts");
  fs.writeFileSync(
    historyFile,
    `export default ${JSON.stringify(newHistory)}`,
    { encoding: "utf-8" }
  );

  const indexFilePath = path.join(process.cwd(), ".content", "index.ts");
  if (!fs.existsSync(indexFilePath)) {
    fs.writeFileSync(
      indexFilePath,
      `export { allPosts, type PostType } from './meta';\n`,
      {
        encoding: "utf-8",
      }
    );
  }

  const metaFilePath = path.join(process.cwd(), ".content", "meta.ts");
  const postsPath = path.join(process.cwd(), ".content/posts");

  if (!fs.existsSync(postsPath)) {
    fs.mkdirSync(postsPath);
  }

  for (const file of fileMetaList) {
    const filePath = path.join(
      process.cwd(),
      ".content",
      "posts",
      `${file.fileName}.ts`
    );
    fs.writeFileSync(
      filePath,
      `export default ${JSON.stringify(file, null, 2)}`
    );
  }

  if (!fs.existsSync(metaFilePath)) {
    const metaContent = `
  // @ts-nocheck
  type FrontMatter = {
    title: string;
    description?: string;
    cover?: string;
  };
  
  export type PostType = {
    id:string,
    md5: string;
    filePath: string;
    content: string;
    fileName: string;
    subject: string[];
    frontMatter: FrontMatter;
    updateAt: number;
  };
  
  function importAll(r: __WebpackModuleApi.RequireContext) {
    return r
      .keys()
      .filter((key) => !key.includes('.content/posts')) // 过滤掉重复
      .map((key) => r(key).default || r(key));
  }
  
  export const allPosts = importAll(
    require.context('./posts/', false, /.ts$/),
  ) as PostType[];
  \n`;
    fs.writeFileSync(metaFilePath, metaContent, { encoding: "utf-8" });
  }
}

main();
