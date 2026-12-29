import { localizePath, type Locale } from '../i18n/ui';

export interface Project {
  title: string;
  description: string;
  href?: string;
}

export function getProjects(locale: Locale): readonly Project[] {
  if (locale === 'vi') {
    return [
      {
        title: 'Core Terminal (lmhunh.github.io)',
        description: 'Kho lưu trữ khoa học cá nhân và trang điều hướng học thuật xây dựng bằng Astro.',
        href: localizePath('/projects', 'vi'),
      },
      {
        title: 'Công cụ Khoa học & Tính toán',
        description: 'Các script phân tích dữ liệu, ghi chép phổ học Raman và quy trình mô phỏng số.',
        href: localizePath('/resources', 'vi'),
      },
    ];
  }

  return [
    {
      title: 'Core Terminal (lmhunh.github.io)',
      description: 'Personal scientific archive and academic navigation dashboard built with Astro.',
      href: localizePath('/projects', 'en'),
    },
    {
      title: 'Scientific & Computational Tools',
      description: 'Data analysis scripts, Raman spectroscopy notes, and numerical simulation workflows.',
      href: localizePath('/resources', 'en'),
    },
  ];
}
