/* SPDX-License-Identifier: GPL-3.0-or-later */
/* Copyright © 2025 Inkdex */

export default [
  { text: "Installation", link: "/installation" },
  { text: "Extension List", link: "/extension-list" },
  {
    text: "Guides",
    link: "/guides",
    collapsed: false,
    items: [
      { text: "Content Settings", link: "/guides/content-settings" },
      {
        text: "Content Service Extensions",
        link: "/guides/content-service-extensions",
      },
      {
        text: "Tracker Service Extensions",
        link: "/guides/tracker-service-extensions",
      },
      { text: "Migration", link: "/guides/migration" },
    ],
  },
  { text: "FAQ", link: "/faq" },
  { text: "Support", link: "/support" },
  {
    text: "Development",
    link: "/development",
    collapsed: true,
    items: [
      {
        text: "Extensions",
        link: "/development/extensions",
        collapsed: true,
        items: [
          {
            text: "Your First Extension",
            link: "/development/extensions/start",
          },
          {
            text: "First Edits",
            link: "/development/extensions/first-edits",
          },
          {
            text: "Main.ts",
            link: "/development/extensions/main.ts",
          },
          {
            text: "Quirks and Tools",
            link: "/development/extensions/quirks-and-tools",
          },
          {
            text: "Discover Section",
            link: "/development/extensions/discover_section",
          },
          {
            text: "Chapter Providing",
            link: "/development/extensions/chapter_providing",
          },
        ],
      },
      {
        text: "Website",
        link: "/development/website",
      },
      {
        text: "Tooling",
        link: "/development/tooling",
      },
    ],
  },
];
