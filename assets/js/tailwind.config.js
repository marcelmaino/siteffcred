/**
 * FF Cred — Design tokens (Tailwind Play CDN config)
 * Identidade adaptada do DNA finzo/corex para a marca FF Cred:
 * verde-petróleo profundo + dourado (acento de ação) + ciano tech.
 */
tailwind.config = {
  theme: {
    extend: {
      colors: {
        ink: '#07221F', // verde mais profundo
        forest: {
          DEFAULT: '#0C322D', // dark primário (seções)
          700: '#114039', // variante / hover
          600: '#165047',
          900: '#07221F',
        },
        cream: '#F4F3EE', // off-white quente (seções claras)
        gold: {
          DEFAULT: '#D2A24C', // acento de ação (CTA, eyebrow, ícones)
          light: '#E7C886',
          dark: '#B5863A',
        },
        aqua: {
          DEFAULT: '#34D8C4', // ciano tech (detalhes / partículas)
          soft: '#8BEADD',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        eyebrow: '0.18em',
        tightish: '-0.02em',
        display: '-0.035em',
      },
      borderRadius: {
        pill: '56px',
        card: '24px',
        soft: '18px',
      },
      boxShadow: {
        lift: '0 20px 40px 0 rgba(7,34,31,0.16)',
        'lift-sm': '0 10px 24px 0 rgba(7,34,31,0.12)',
        gold: '0 16px 40px -8px rgba(210,162,76,0.45)',
      },
      maxWidth: {
        content: '1250px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
};
