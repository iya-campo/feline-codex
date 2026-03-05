import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Feline Codex',
  description: 'A web-based cat simulator where you rescue, care for, and learn about adorable felines.',
};

export default function Head() {
  return (
    <>
      <meta charSet='UTF-8' />
      <meta name='viewport' content='width=device-width, initial-scale=1.0' />
      <title>{metadata.title?.toString()}</title>
      <meta name='description' content={metadata.description?.toString()} />
    </>
  );
}
