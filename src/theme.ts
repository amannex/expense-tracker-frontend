import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

const config: ThemeConfig = { initialColorMode: 'light', useSystemColorMode: false };

// Palette
// canvas  #F3F4F8  app background
// surface #FFFFFF  panels
// ink     #161B2E  text and the dark hero panel
// muted   #646B82  secondary text
// line    #E4E7EF  borders
// cobalt  #3D4EF0  primary actions and focus
const theme = extendTheme({
  config,
  colors: {
    canvas: '#F3F4F8',
    ink: '#161B2E',
    muted: '#646B82',
    line: '#E4E7EF',
    brand: {
      50: '#EEF0FF',
      100: '#DDE1FF',
      200: '#BCC3FF',
      300: '#949FFB',
      400: '#6877F6',
      500: '#3D4EF0',
      600: '#2F3DD0',
      700: '#2631A8',
      800: '#1E2780',
      900: '#161D5C',
    },
  },
  fonts: {
    heading: "'Bricolage Grotesque', 'Geist', system-ui, sans-serif",
    body: "'Geist', system-ui, -apple-system, sans-serif",
  },
  radii: {
    panel: '20px',
  },
  shadows: {
    outline: '0 0 0 3px rgba(61, 78, 240, 0.35)',
    panel: '0 1px 2px rgba(22, 27, 46, 0.04), 0 8px 24px -12px rgba(22, 27, 46, 0.10)',
  },
  styles: {
    global: {
      body: {
        bg: 'canvas',
        color: 'ink',
        WebkitFontSmoothing: 'antialiased',
      },
      '.num': {
        fontVariantNumeric: 'tabular-nums',
      },
      '@media (prefers-reduced-motion: reduce)': {
        '*': { transition: 'none !important', animation: 'none !important' },
      },
    },
  },
  components: {
    Heading: {
      baseStyle: {
        color: 'ink',
        fontWeight: 700,
        letterSpacing: '-0.025em',
      },
    },
    Button: {
      baseStyle: {
        fontWeight: 600,
        borderRadius: '12px',
      },
      variants: {
        solid: (props: { colorScheme: string }) =>
          props.colorScheme === 'brand'
            ? {
                bg: 'brand.500',
                color: 'white',
                _hover: { bg: 'brand.600', _disabled: { bg: 'brand.500' } },
                _active: { bg: 'brand.700' },
              }
            : {},
        soft: {
          bg: 'white',
          color: 'ink',
          border: '1px solid',
          borderColor: 'line',
          _hover: { bg: '#F8F9FC', borderColor: '#D5D9E5' },
          _active: { bg: '#EEF0F5' },
        },
      },
    },
    Input: {
      defaultProps: { focusBorderColor: 'brand.500' },
      variants: {
        outline: {
          field: {
            bg: 'white',
            borderRadius: '12px',
            borderColor: 'line',
            _hover: { borderColor: '#CDD2DF' },
          },
        },
      },
    },
    Select: {
      defaultProps: { focusBorderColor: 'brand.500' },
      variants: {
        outline: {
          field: {
            bg: 'white',
            borderRadius: '12px',
            borderColor: 'line',
            _hover: { borderColor: '#CDD2DF' },
          },
        },
      },
    },
    Textarea: {
      defaultProps: { focusBorderColor: 'brand.500' },
      variants: {
        outline: {
          bg: 'white',
          borderRadius: '12px',
          borderColor: 'line',
          _hover: { borderColor: '#CDD2DF' },
        },
      },
    },
    FormLabel: {
      baseStyle: {
        fontSize: 'sm',
        fontWeight: 600,
        color: 'ink',
        mb: 1.5,
      },
    },
    Menu: {
      baseStyle: {
        list: {
          borderRadius: '14px',
          borderColor: 'line',
          boxShadow: 'panel',
          py: 1.5,
        },
        item: {
          fontSize: 'sm',
          mx: 1.5,
          w: 'auto',
          borderRadius: '8px',
        },
      },
    },
  },
});

export default theme;
