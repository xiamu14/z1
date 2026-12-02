import { writeFileSync } from "node:fs";
import { join } from "node:path";

const template = `---
title: 
description: 
cover: 
---

### {title}
`;

const postsDir = join(process.cwd(), "posts");
const timestamp = Date.now();
const filename = `post-${timestamp}.md`;
const filepath = join(postsDir, filename);

writeFileSync(filepath, template);

console.log(`Created new post: ${filename}`);
