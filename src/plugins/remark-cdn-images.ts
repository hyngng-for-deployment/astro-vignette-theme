import { rewriteToCdnUrl, shouldRewriteCdnUrl } from '../utils/cdn';

type MarkdownNode = {
  type?: string;
  url?: string;
  children?: MarkdownNode[];
};

type RemarkCdnImagesOptions = {
  basePrefix?: string;
};

function applyBasePrefix(url: string, basePrefix: string): string {
  if (!basePrefix || !url.startsWith('/') || url.startsWith('//')) return url;
  if (url === basePrefix || url.startsWith(`${basePrefix}/`)) return url;
  return `${basePrefix}${url}`;
}

function visitImages(node: MarkdownNode, basePrefix: string) {
  if (node.type === 'image' && node.url && shouldRewriteCdnUrl(node.url)) {
    node.url = applyBasePrefix(rewriteToCdnUrl(node.url), basePrefix);
  }

  node.children?.forEach((child) => visitImages(child, basePrefix));
}

export function remarkCdnImages(options: RemarkCdnImagesOptions = {}) {
  const basePrefix = options.basePrefix ?? '';
  return (tree: MarkdownNode) => {
    visitImages(tree, basePrefix);
  };
}
