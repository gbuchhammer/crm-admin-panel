import './globals.css';
import '../styles/shared.css';
import { AuthProvider } from '../context/AuthContext';
import { PageTitleProvider } from '../context/PageTitleContext';

export const metadata = {
  title: 'CRM YP Admin — Gestión de Clientes',
  description: 'Panel administrativo para la gestión de clientes de YP.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <AuthProvider>
          <PageTitleProvider>{children}</PageTitleProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
