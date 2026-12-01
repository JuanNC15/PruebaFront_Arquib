'use client';

import { App, ConfigProvider } from 'antd';
import esES from 'antd/locale/es_ES';
import { appTheme } from '@/theme/theme';

// Todo lo que necesita contexto del lado del cliente queda acá,
// así el layout raíz sigue siendo un Server Component.
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider theme={appTheme} locale={esES}>
      <App>{children}</App>
    </ConfigProvider>
  );
}
