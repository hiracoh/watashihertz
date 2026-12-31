import StudioLayout from '../StudioLayout';

export { metadata } from '../StudioLayout';

export default function RootLayout({ children }) {
  return <StudioLayout lang="ja">{children}</StudioLayout>;
}
