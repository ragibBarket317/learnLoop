import { PageLoading } from "@/components/shared/page-loading";

// Shows right away on navigation, so a click never looks frozen while the server loads the page.
export default function AppLoading() {
  return <PageLoading />;
}
