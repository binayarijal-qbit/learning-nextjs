import './globals.css';
import Header from '@/components/Header';

export const metadata = {
  title: 'Coffee Shop - Best Hot Coffee in Town',
  description: 'Explore our selection of premium hot coffees',
  keywords: ['coffee', 'hot drinks', 'espresso', 'latte'],
  authors: [{ name: 'Coffee Shop Team' }],

  openGraph: {
    title: 'Coffee Shop',
    description: 'Best hot coffee in town',
    url: 'https://coffeeshop.com',
    siteName: 'Coffee Shop',
    images: ['/og-image.jpg'],
  },

  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main className="main-content">
          {children}
        </main>
      </body>
    </html>
  )
}