import {describe, it, expect, vi, afterEach} from 'vitest';
import {render} from '@testing-library/react';
import Layout from '../components/layout';

vi.mock('next/head', () => ({
  default: ({children}: {children: React.ReactNode}) => <>{children}</>,
}));

vi.mock('next/script', () => ({
  default: ({
    id,
    src,
    children,
  }: {
    id?: string;
    src?: string;
    children?: React.ReactNode;
  }) => (
    <script data-testid={id ?? 'ga-script'} data-src={src}>
      {children}
    </script>
  ),
}));

describe('Layout GoogleAnalytics', () => {
  const originalGaId = process.env.NEXT_PUBLIC_GA_ID;

  afterEach(() => {
    if (originalGaId === undefined) {
      delete process.env.NEXT_PUBLIC_GA_ID;
    } else {
      process.env.NEXT_PUBLIC_GA_ID = originalGaId;
    }
  });

  it('does not render GA4 scripts when NEXT_PUBLIC_GA_ID is unset', () => {
    delete process.env.NEXT_PUBLIC_GA_ID;
    const {queryByTestId} = render(
      <Layout>
        <p>Hello</p>
      </Layout>,
    );

    expect(queryByTestId('ga-script')).not.toBeInTheDocument();
    expect(queryByTestId('ga4-init')).not.toBeInTheDocument();
  });

  it('gates GA4 initialization on grant.cm when NEXT_PUBLIC_GA_ID is set', () => {
    process.env.NEXT_PUBLIC_GA_ID = 'G-VXQLBC7NN1';
    const {getByTestId} = render(
      <Layout>
        <p>Hello</p>
      </Layout>,
    );

    expect(getByTestId('ga-script')).toHaveAttribute(
      'data-src',
      'https://www.googletagmanager.com/gtag/js?id=G-VXQLBC7NN1',
    );
    const initScript = getByTestId('ga4-init').textContent ?? '';
    expect(initScript).toContain("window.location.hostname === 'grant.cm'");
    expect(initScript).toContain("gtag('config', 'G-VXQLBC7NN1')");
  });
});
