import React from 'react';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createStore } from 'redux';
import App from './App';

jest.mock('./helpers/AuthType/fakeBackend', () => () => {});
jest.mock('./routes/', () => ({
  publicRoutes: [{ path: '/login' }],
  authProtectedRoutes: [{ path: '/dashboard' }],
}));
jest.mock('./components/VerticalLayout/', () => () => 'Vertical dashboard');
jest.mock('./components/HorizontalLayout/', () => () => 'Horizontal dashboard');
jest.mock('./components/NonAuthLayout', () => () => 'Public page');
jest.mock('./routes/route', () => ({ layout: Layout }) => Layout());

const originalUrl = window.location.href;
afterEach(() => window.history.replaceState({}, '', originalUrl));

test.each([
  ['/login', 'horizontal', 'Public page'],
  ['/dashboard', 'horizontal', 'Horizontal dashboard'],
  ['/dashboard', 'vertical', 'Vertical dashboard'],
])('%s with %s layout', (path, layoutType, expected) => {
  window.history.replaceState({}, '', path);
  const store = createStore(() => ({ Layout: { layoutType } }));
  const { getByText } = render(<Provider store={store}><App /></Provider>);
  expect(getByText(expected)).toBeTruthy();
});
