import { defineConfig, passthroughImageService } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  image: {
    service: passthroughImageService(),
  },
  integrations: [
    starlight({
      title: "KathCode",
      logo: {
        dark: "./src/assets/logo-dark-no-tagline.png",
        light: "./src/assets/logo-light-no-tagline.png",
        alt: "KathCode",
        replacesTitle: true,
      },
      components: {
        Header: "./src/components/Header.astro",
        ThemeSelect: "./src/components/ThemeSelect.astro",
        PageFrame: "./src/components/PageFrame.astro",
        PageTitle: "./src/components/PageTitle.astro",
      },
      customCss: [
        "@fontsource/jersey-15/400.css",
        "@fontsource/poppins/400.css",
        "@fontsource/poppins/600.css",
        "@fontsource/poppins/700.css",
        "./tokens.css",
        "./src/styles/base.css",
        "./src/styles/custom.css",
      ],
      social: {
        github: "https://github.com/Kathford-IT-Club-KIC",
      },
      sidebar: [
        {
          label: "Introduction",
          link: "/introduction",
          items: [],
        },
        {
          label: "Event Timeline",
          items: [{ label: "Timeline", link: "/event-timeline/timeline/" }],
        },
        {
          label: "Rulebook",
          items: [
            { label: "Kathcode Rulebook", link: "/rules/rules/" },
            { label: "Initial Selection Criteria", link: "/rules/selection/" },
            { label: "Evaluation Criteria", link: "/rules/evaulate/" },
          ],
        },
        {
          label: "Registration",
          items: [
            { label: "How to register?", link: "/registration/register/" },
          ],
        },
        {
          label: "Sponsor",
          items: [{ label: "Sponsorship", link: "/sponsorship/sponsor/" }],
        },
        {
          label: "Contact",
          items: [{ label: "Contact us", link: "/contacts/contact/" }],
        },
      ],
    }),
  ],
});
