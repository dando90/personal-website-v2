type ProjectAsset = {
  image: string;
  githubUrl: string;
  demoUrl?: string;
};

function defineProjectAsset(asset: ProjectAsset): ProjectAsset {
  return asset;
}

export const projectAssets = {
  imapMailMcp: defineProjectAsset({
    image: "/images/projects/imap-mail-mcp.svg",
    githubUrl: "https://github.com/dando90/imap-mail-mcp",
  }),
  counterJavaScript: defineProjectAsset({
    image: "/images/projects/counter-javascript.webp",
    githubUrl: "https://github.com/dando90/counter",
    demoUrl: "/projects/counter/",
  }),
  bookFinder: defineProjectAsset({
    image: "/images/projects/book-finder.webp",
    githubUrl: "https://github.com/dando90/bookfinder",
    demoUrl: "/projects/bookfinder/",
  }),
  phpRestApi: defineProjectAsset({
    image: "/images/projects/php-rest-api.webp",
    githubUrl: "https://github.com/dando90/apirest-php",
    demoUrl: "/projects/apirest-php/demo",
  }),
  reactNyTimesClone: defineProjectAsset({
    image: "/images/projects/react-ny-times-clone.webp",
    githubUrl: "https://github.com/dando90/nytimesclone",
    demoUrl: "/projects/nytimesclone/",
  }),
  personalWebsiteV1: defineProjectAsset({
    image: "/images/projects/personal-website-v1.webp",
    githubUrl: "https://github.com/dando90/personal-website-v1",
    demoUrl: "/projects/personal-website-v1/",
  }),
  personalWebsiteV2: defineProjectAsset({
    image: "/images/projects/personal-website-v2.webp",
    githubUrl: "https://github.com/dando90/personal-website-v2",
  }),
  driveSync: defineProjectAsset({
    image: "/images/projects/drivesync.svg",
    githubUrl: "https://github.com/dando90/drive-sync",
  }),
  hostList: defineProjectAsset({
    image: "/images/projects/hostlist.webp",
    githubUrl: "https://github.com/dando90/hostlist-local",
    demoUrl: "/projects/hostlist-server/",
  }),
};

export type ProjectId = keyof typeof projectAssets;
