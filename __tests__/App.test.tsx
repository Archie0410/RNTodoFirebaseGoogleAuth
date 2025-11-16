/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { render } from '@testing-library/react-native';
import HomeScreen from '../src/screens/HomeScreen';

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});

it('renders HomeScreen title', () => {
	const { getByText } = render(
		// pass minimal props
		<HomeScreen onToggleTheme={() => {}} isDark={false} />
	);
	expect(getByText('Tasks')).toBeTruthy();
});
