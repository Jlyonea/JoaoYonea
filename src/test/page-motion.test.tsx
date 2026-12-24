import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { PageMotion } from '@/components/portfolio-motion';

type ObserverCallback = (entries: Array<{ isIntersecting: boolean; target: Element }>) => void;
let observerCallback: ObserverCallback = () => {};
const observe = vi.fn();
const unobserve = vi.fn();
const disconnect = vi.fn();

function Page() {
  return <>
	<PageMotion />
	<header className="site-header" data-testid="header" />
	<section data-testid="section" data-reveal />
  </>;
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal('IntersectionObserver', class {
	constructor(callback: ObserverCallback) { observerCallback = callback; }
	observe = observe;
	unobserve = unobserve;
	disconnect = disconnect;
  });
  Object.defineProperty(window, 'requestAnimationFrame', { configurable: true, writable: true, value: (callback: FrameRequestCallback) => { callback(0); return 1; } });
  Object.defineProperty(window, 'cancelAnimationFrame', { configurable: true, writable: true, value: () => {} });
  Object.defineProperty(window, 'scrollY', { configurable: true, writable: true, value: 0 });
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('Page motion', () => {
  it('reveals marked sections only when they enter the viewport', () => {
	render(<Page />);
	const section = screen.getByTestId('section');
	expect(document.documentElement).toHaveClass('motion-ready');
	expect(observe).toHaveBeenCalledWith(section);
	expect(section).not.toHaveClass('is-revealed');
	act(() => observerCallback([{ isIntersecting: true, target: section }]));
	expect(section).toHaveClass('is-revealed');
	expect(unobserve).toHaveBeenCalledWith(section);
  });

  it('marks the header as scrolled after the page moves and restores it at the top', () => {
	render(<Page />);
	const header = screen.getByTestId('header');
	expect(header).not.toHaveClass('is-scrolled');
	window.scrollY = 200;
	fireEvent.scroll(window);
	expect(header).toHaveClass('is-scrolled');
	window.scrollY = 0;
	fireEvent.scroll(window);
	expect(header).not.toHaveClass('is-scrolled');
  });

  it('shows every marked section immediately when the browser cannot observe intersections', () => {
	vi.stubGlobal('IntersectionObserver', undefined);
	Reflect.deleteProperty(window, 'IntersectionObserver');
	render(<Page />);
	expect(screen.getByTestId('section')).toHaveClass('is-revealed');
  });
});
