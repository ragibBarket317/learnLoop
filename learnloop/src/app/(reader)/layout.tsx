/** Pages for reading: no sidebar or header, so the page gets the whole screen. */
export default function ReaderLayout({ children }: LayoutProps<"/">) {
  return <main>{children}</main>;
}
