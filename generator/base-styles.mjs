export const baseStyles = `
  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    font-family: Arial, Helvetica, sans-serif;
  }

  a {
    color: inherit;
  }

  h1,
  h2,
  h3,
  p {
    margin-top: 0;
  }

  .skip-link {
    position: fixed;
    top: 0;
    left: 1rem;
    z-index: 10;
    padding: 0.75rem 1rem;
    transform: translateY(-120%);
  }

  .skip-link:focus {
    transform: translateY(0);
  }

  a:focus-visible {
    outline: 3px solid currentColor;
    outline-offset: 4px;
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  address {
    font-style: normal;
  }

  .details {
    display: contents;
  }

  .summary p + p {
    margin-top: 0.85em;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *,
    *::before,
    *::after {
      animation-duration: 0.01ms;
      animation-iteration-count: 1;
      transition-duration: 0.01ms;
    }
  }
`;
