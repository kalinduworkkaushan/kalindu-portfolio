import React from 'react';
import { createRoot } from 'react-dom/client';
import PortfolioPage from './PortfolioPage';
import { portfolio, itSupport, dataAnalyst, itAudit } from './data';
import './styles.css';

function NotFound() {
  return (
    <main className="not-found">
      <span className="project-category">404 · PAGE NOT FOUND</span>
      <h1>This page isn’t here.</h1>
      <p>The page may have moved. You can return to the main portfolio.</p>
      <a className="ui-button primary" href="/">Go to portfolio</a>
    </main>
  );
}

const path = window.location.pathname.replace(/\/+$/, '') || '/';
const profile = path === '/it-support'
  ? itSupport
  : path === '/data-analyst'
    ? dataAnalyst
    : path === '/it-audit'
      ? itAudit
      : path === '/'
        ? portfolio
        : null;

createRoot(document.getElementById('root')).render(
  <React.StrictMode>{profile ? <PortfolioPage profile={profile} /> : <NotFound />}</React.StrictMode>,
);
