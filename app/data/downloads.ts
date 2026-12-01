/** 下载页数据，已不再使用 JSON */

export interface DownloadMeta {
  id: string;
  version: string;
  type: string;
  fileSize: string;
  updateDate: string;
  description: string;
  coverUrl?: string;
  downloadUrl: string;
  mirrorDownloadUrl?: string;
}

export const DOWNLOAD_META: DownloadMeta[] = [
  {
    id: 'pidan-system',
    type: 'Pidan System',
    version: 'WinServer 2028 Build 29706',
    fileSize: '9.43 GB',
    updateDate: '2026-11-25',
    description: '皮蛋自己封装的系统。',
    coverUrl: 'https://img.remit.ee/i/68SjqigbuR8x',
    downloadUrl: 'https://1836443871.mshare.123pan.cn/123pan/G6sfTd-AQ6uv?pwd=gada',
  },
  {
    id: 'pidanui-air',
    type: 'PidanUI-Air',
    version: 'Windows 10 22H2 v0.5',
    fileSize: '3.80 GB',
    updateDate: '2026-10-25',
    description: 'PidanUI 的轻量化版本。',
    coverUrl: 'https://img.remit.ee/i/hsjlCZAGQuf2',
    downloadUrl: 'https://1843695941.share.123pan.cn/123pan/BWy7Td-DNp73',
  },
  {
    id: 'eggyui',
    type: 'EggyUI',
    version: 'Finale Mini',
    fileSize: '129.57 MB',
    updateDate: '2026-10-20',
    description: 'PidanUI的前身，EggyUI Finale Mini是其最后一个版本。',
    coverUrl: 'https://img.remit.ee/i/zI8bP9bB5wCu',
    downloadUrl: 'https://1843695941.share.123pan.cn/123pan/BWy7Td-Kw7l3',
    // mirrorDownloadUrl: 'https://pan.baidu.com/share/init?surl=Qi2p2hVmeIxIAlU4CB1QKg&pwd=eggy',
  },
];
