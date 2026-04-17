import SectionTitle from "../components/SectionTitle";

export default {
  title: "Design System/SectionTitle",
  component: SectionTitle,
  argTypes: {
    title:    { control: "text" },
    subtitle: { control: "text" },
  },
};

export const TitleOnly = {
  args: { title: "サービス内容" },
};

export const WithSubtitle = {
  args: {
    title:    "制作実績",
    subtitle: "お客様のニーズに応じた高品質なソリューションを提供しています",
  },
};

export const LongTitle = {
  args: { title: "ビジョン・ミッション・バリュー" },
};
