import { defineConfig } from '@apps-in-toss/web-framework/config'

export const brandPrimaryColor = '#D6788F'

export default defineConfig({
  appName: 'rotifolk',
  brand: {
    primaryColor: brandPrimaryColor,
  },
  permissions: [
    { name: 'clipboard', access: 'read' },
    { name: 'clipboard', access: 'write' },
  ],
  webView: {},
  webBundleDir: 'dist',
  navigationBar: { withBackButton: true, withHomeButton: true },
})
