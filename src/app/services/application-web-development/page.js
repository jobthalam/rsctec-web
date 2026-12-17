import AppWebDevelopment from "@/components/screens/AppWebDevelopment/AppWebDevelopment";
import { APP_DEV_SEO } from "@/constants/appDevData";

export const metadata = {
  title: APP_DEV_SEO.title,
  description: APP_DEV_SEO.description,
};

export default function ApplicationWebDevelopmentPage() {
  return <AppWebDevelopment />;
}
